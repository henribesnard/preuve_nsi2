import { readFileSync } from "node:fs";

import { dirname, join, relative } from "node:path";

import fg from "fast-glob";

import { parse as parseYaml } from "yaml";

import { detecterTypeFichier } from "./schemas.js";

export interface CouvertureFichier {
  fichier: string;
  sourceReferentielId: string;
  cibleReferentielId: string;
  mesuresSourceTotal: number;
  mesuresSourceLiees: number;
  mesuresCibleTotal: number;
  mesuresCibleLiees: number;
  sourcesSansCorrespondance: string[];
  ciblesSansCorrespondance: string[];
}

/** Collecte les identifiants de mesures par référentiel à partir des fichiers d'objectifs. */
async function collecterMesuresParReferentiel(
  racine: string,
  fichiers: string[],
): Promise<Map<string, Set<string>>> {
  const mesuresParRef = new Map<string, Set<string>>();
  for (const f of fichiers) {
    const type = detecterTypeFichier(relative(racine, f));
    if (type !== "objectifs") continue;
    const donnees = parseYaml(readFileSync(f, "utf-8")) as Record<string, unknown>;
    const refId = donnees.referentiel_id as string;
    const set = mesuresParRef.get(refId) ?? new Set<string>();
    const objectifs = (donnees.objectifs as Array<Record<string, unknown>>) ?? [];
    for (const obj of objectifs) {
      const mesures = (obj.mesures as Array<Record<string, unknown>>) ?? [];
      for (const m of mesures) {
        if (typeof m.id === "string") set.add(m.id);
      }
    }
    mesuresParRef.set(refId, set);
  }
  return mesuresParRef;
}

/**
 * Calcule le taux de couverture de chaque table de correspondances :
 * part des mesures source ayant au moins un lien, et part des mesures cible
 * ayant au moins un lien. Une mesure absente de la table (ajout ou suppression
 * entre versions) apparaît dans les listes « sans correspondance ».
 */
export async function calculerCouverture(racine: string): Promise<CouvertureFichier[]> {
  const fichiers = await fg("**/*.yaml", { cwd: racine, absolute: true });
  const mesuresParRef = await collecterMesuresParReferentiel(racine, fichiers);

  const resultats: CouvertureFichier[] = [];
  for (const f of fichiers) {
    const rel = relative(racine, f).split(/[\\/]/).join("/");
    if (detecterTypeFichier(rel) !== "correspondances") continue;
    const donnees = parseYaml(readFileSync(f, "utf-8")) as Record<string, unknown>;
    const srcId = donnees.source_referentiel_id as string;
    const cibleId = donnees.cible_referentiel_id as string;
    const src = mesuresParRef.get(srcId) ?? new Set<string>();
    const cible = mesuresParRef.get(cibleId) ?? new Set<string>();

    const srcLiees = new Set<string>();
    const cibleLiees = new Set<string>();
    const correspondances = (donnees.correspondances as Array<Record<string, unknown>>) ?? [];
    for (const c of correspondances) {
      const srcMesure = c.source_mesure_id as string;
      const cibleMesure = c.cible_mesure_id as string;
      if (src.has(srcMesure)) srcLiees.add(srcMesure);
      if (cible.has(cibleMesure)) cibleLiees.add(cibleMesure);
    }

    resultats.push({
      fichier: rel,
      sourceReferentielId: srcId,
      cibleReferentielId: cibleId,
      mesuresSourceTotal: src.size,
      mesuresSourceLiees: srcLiees.size,
      mesuresCibleTotal: cible.size,
      mesuresCibleLiees: cibleLiees.size,
      sourcesSansCorrespondance: [...src].filter((id) => !srcLiees.has(id)),
      ciblesSansCorrespondance: [...cible].filter((id) => !cibleLiees.has(id)),
    });
  }
  return resultats;
}

function pourcentage(liees: number, total: number): string {
  if (total === 0) return "n/a";
  return `${((100 * liees) / total).toFixed(1)} %`;
}

function lister(ids: string[], max = 10): string {
  if (ids.length === 0) return "aucune";
  const visibles = ids.slice(0, max).join(", ");
  return ids.length > max ? `${visibles}, … et ${ids.length - max} autres` : visibles;
}

// Exécution en ligne de commande
if (import.meta.url === `file:///${process.argv[1]?.replace(/\\/g, "/")}` || process.argv[1]?.endsWith("couverture.ts")) {
  const { fileURLToPath } = await import("node:url");
  const racine = join(dirname(fileURLToPath(import.meta.url)), "..", "..", "..", "referentiels");
  const resultats = await calculerCouverture(racine);
  if (resultats.length === 0) {
    console.log("Aucune table de correspondances trouvée.");
  }
  for (const r of resultats) {
    console.log(`${r.fichier} (${r.sourceReferentielId} -> ${r.cibleReferentielId})`);
    console.log(
      `  source : ${r.mesuresSourceLiees}/${r.mesuresSourceTotal} mesures avec correspondance (${pourcentage(r.mesuresSourceLiees, r.mesuresSourceTotal)})`,
    );
    console.log(
      `  cible  : ${r.mesuresCibleLiees}/${r.mesuresCibleTotal} mesures avec correspondance (${pourcentage(r.mesuresCibleLiees, r.mesuresCibleTotal)})`,
    );
    console.log(`  source sans correspondance : ${lister(r.sourcesSansCorrespondance)}`);
    console.log(`  cible sans correspondance  : ${lister(r.ciblesSansCorrespondance)}`);
  }
}
