import { readFileSync } from "node:fs";
import { relative } from "node:path";
import Ajv2020 from "ajv/dist/2020.js";
import addFormats from "ajv-formats";
import fg from "fast-glob";
import { parse as parseYaml } from "yaml";
import { chargerSchema, SCHEMAS, detecterTypeFichier, type TypeSchema } from "./schemas.js";

export interface Erreur {
  fichier: string;
  chemin: string;
  message: string;
}

/** Crée un validateur Ajv avec tous les schémas chargés. */
function creerValidateur(): Ajv2020 {
  const ajv = new Ajv2020({ allErrors: true, strict: false });
  addFormats(ajv);
  for (const [, nomFichier] of Object.entries(SCHEMAS)) {
    ajv.addSchema(chargerSchema(nomFichier), nomFichier);
  }
  return ajv;
}

/**
 * Charge et valide un fichier YAML contre son schéma.
 * Renvoie les erreurs (vide si valide).
 */
function validerFichier(
  ajv: Ajv2020,
  cheminFichier: string,
  racine: string,
): Erreur[] {
  const erreurs: Erreur[] = [];
  const type = detecterTypeFichier(relative(racine, cheminFichier));
  if (!type) return [];

  const contenu = readFileSync(cheminFichier, "utf-8");
  let donnees: unknown;
  try {
    donnees = parseYaml(contenu);
  } catch (e) {
    erreurs.push({
      fichier: relative(racine, cheminFichier),
      chemin: "/",
      message: `Erreur de syntaxe YAML : ${e instanceof Error ? e.message : String(e)}`,
    });
    return erreurs;
  }

  const nomSchema = SCHEMAS[type];
  const valide = ajv.validate(nomSchema, donnees);
  if (!valide && ajv.errors) {
    for (const err of ajv.errors) {
      erreurs.push({
        fichier: relative(racine, cheminFichier),
        chemin: err.instancePath || "/",
        message: `${err.keyword}: ${err.message}${err.params ? ` (${JSON.stringify(err.params)})` : ""}`,
      });
    }
  }

  return erreurs;
}

/** Collecte tous les identifiants de mesures de tous les fichiers d'objectifs. */
function collecterIdMesures(
  fichiersObjectifs: { chemin: string; donnees: Record<string, unknown> }[],
): Set<string> {
  const ids = new Set<string>();
  for (const { donnees } of fichiersObjectifs) {
    const objectifs = donnees.objectifs as Array<Record<string, unknown>> | undefined;
    if (!objectifs) continue;
    for (const obj of objectifs) {
      const mesures = obj.mesures as Array<Record<string, unknown>> | undefined;
      if (!mesures) continue;
      for (const m of mesures) {
        if (typeof m.id === "string") ids.add(m.id);
      }
    }
  }
  return ids;
}

/** Collecte tous les identifiants (objectifs + mesures) et détecte les doublons. */
function verifierUniciteIds(
  fichiersObjectifs: { chemin: string; donnees: Record<string, unknown> }[],
  racine: string,
): Erreur[] {
  const erreurs: Erreur[] = [];
  const idsVus = new Map<string, string>();

  for (const { chemin, donnees } of fichiersObjectifs) {
    const objectifs = donnees.objectifs as Array<Record<string, unknown>> | undefined;
    if (!objectifs) continue;
    for (const obj of objectifs) {
      const objId = obj.id as string;
      if (idsVus.has(objId)) {
        erreurs.push({
          fichier: relative(racine, chemin),
          chemin: `/objectifs/${objId}`,
          message: `Identifiant dupliqué : « ${objId} » (déjà dans ${idsVus.get(objId)})`,
        });
      } else {
        idsVus.set(objId, relative(racine, chemin));
      }

      const mesures = obj.mesures as Array<Record<string, unknown>> | undefined;
      if (!mesures) continue;
      for (const m of mesures) {
        const mId = m.id as string;
        if (idsVus.has(mId)) {
          erreurs.push({
            fichier: relative(racine, chemin),
            chemin: `/objectifs/${objId}/mesures/${mId}`,
            message: `Identifiant dupliqué : « ${mId} » (déjà dans ${idsVus.get(mId)})`,
          });
        } else {
          idsVus.set(mId, relative(racine, chemin));
        }
      }
    }
  }
  return erreurs;
}

/** Vérifie que les correspondances pointent vers des mesures existantes. */
function verifierCorrespondances(
  fichiersCorrespondances: { chemin: string; donnees: Record<string, unknown> }[],
  idsMesures: Set<string>,
  racine: string,
): Erreur[] {
  const erreurs: Erreur[] = [];
  for (const { chemin, donnees } of fichiersCorrespondances) {
    const correspondances = donnees.correspondances as Array<Record<string, unknown>> | undefined;
    if (!correspondances) continue;
    for (const c of correspondances) {
      const src = c.source_mesure_id as string;
      const cible = c.cible_mesure_id as string;
      if (!idsMesures.has(src)) {
        erreurs.push({
          fichier: relative(racine, chemin),
          chemin: `/correspondances/${src}`,
          message: `Correspondance source vers une mesure inexistante : « ${src} »`,
        });
      }
      if (!idsMesures.has(cible)) {
        erreurs.push({
          fichier: relative(racine, chemin),
          chemin: `/correspondances/${cible}`,
          message: `Correspondance cible vers une mesure inexistante : « ${cible} »`,
        });
      }
    }
  }
  return erreurs;
}

/** Vérifie que texte_officiel n'est pas présent si mode_texte = resume. */
function verifierModeTexte(
  fichiersReferentiel: { chemin: string; donnees: Record<string, unknown> }[],
  fichiersObjectifs: { chemin: string; donnees: Record<string, unknown> }[],
  racine: string,
): Erreur[] {
  const erreurs: Erreur[] = [];

  // Construire la map referentiel_id -> mode_texte
  const modeTexteParRef = new Map<string, string>();
  for (const { donnees } of fichiersReferentiel) {
    const id = donnees.id as string;
    const mode = donnees.mode_texte as string;
    if (id && mode) modeTexteParRef.set(id, mode);
  }

  for (const { chemin, donnees } of fichiersObjectifs) {
    const refId = donnees.referentiel_id as string;
    const mode = modeTexteParRef.get(refId);
    if (mode !== "resume") continue;

    const objectifs = donnees.objectifs as Array<Record<string, unknown>> | undefined;
    if (!objectifs) continue;
    for (const obj of objectifs) {
      const mesures = obj.mesures as Array<Record<string, unknown>> | undefined;
      if (!mesures) continue;
      for (const m of mesures) {
        if (m.texte_officiel !== undefined) {
          erreurs.push({
            fichier: relative(racine, chemin),
            chemin: `/objectifs/${obj.id}/mesures/${m.id}`,
            message: `texte_officiel présent alors que mode_texte = resume pour le référentiel « ${refId} »`,
          });
        }
      }
    }
  }
  return erreurs;
}

export interface ResultatValidation {
  erreurs: Erreur[];
  fichiersValides: number;
}

export async function valider(racineReferentiels: string): Promise<ResultatValidation> {
  const ajv = creerValidateur();
  const erreurs: Erreur[] = [];

  const fichiers = await fg("**/*.yaml", {
    cwd: racineReferentiels,
    absolute: true,
  });

  if (fichiers.length === 0) {
    erreurs.push({
      fichier: racineReferentiels,
      chemin: "/",
      message: "Aucun fichier YAML trouvé dans le répertoire des référentiels.",
    });
    return { erreurs, fichiersValides: 0 };
  }

  let fichiersValides = 0;

  // Phase 1 : validation de chaque fichier contre son schéma
  const fichiersObjectifs: { chemin: string; donnees: Record<string, unknown> }[] = [];
  const fichiersCorrespondances: { chemin: string; donnees: Record<string, unknown> }[] = [];
  const fichiersReferentiel: { chemin: string; donnees: Record<string, unknown> }[] = [];

  for (const f of fichiers) {
    const errs = validerFichier(ajv, f, racineReferentiels);
    erreurs.push(...errs);
    if (errs.length === 0) fichiersValides++;

    const type = detecterTypeFichier(relative(racineReferentiels, f));
    if (type && errs.length === 0) {
      const donnees = parseYaml(readFileSync(f, "utf-8")) as Record<string, unknown>;
      if (type === "objectifs") fichiersObjectifs.push({ chemin: f, donnees });
      if (type === "correspondances") fichiersCorrespondances.push({ chemin: f, donnees });
      if (type === "referentiel") fichiersReferentiel.push({ chemin: f, donnees });
    }
  }

  // Phase 2 : vérifications croisées
  erreurs.push(...verifierUniciteIds(fichiersObjectifs, racineReferentiels));
  const idsMesures = collecterIdMesures(fichiersObjectifs);
  erreurs.push(...verifierCorrespondances(fichiersCorrespondances, idsMesures, racineReferentiels));
  erreurs.push(...verifierModeTexte(fichiersReferentiel, fichiersObjectifs, racineReferentiels));

  return { erreurs, fichiersValides };
}

// Exécution en ligne de commande
if (import.meta.url === `file:///${process.argv[1]?.replace(/\\/g, "/")}` || process.argv[1]?.endsWith("valider.ts")) {
  const { join } = await import("node:path");
  const { dirname } = await import("node:path");
  const { fileURLToPath } = await import("node:url");

  const racine = join(
    dirname(fileURLToPath(import.meta.url)),
    "..",
    "..",
    "..",
    "referentiels",
  );

  const { erreurs, fichiersValides } = await valider(racine);

  if (erreurs.length > 0) {
    console.error(`\n--- ${erreurs.length} erreur(s) ---\n`);
    for (const e of erreurs) {
      console.error(`  ${e.fichier} ${e.chemin}`);
      console.error(`    ${e.message}\n`);
    }
    process.exit(1);
  } else {
    console.log(`Validation réussie : ${fichiersValides} fichier(s) valide(s).`);
  }
}
