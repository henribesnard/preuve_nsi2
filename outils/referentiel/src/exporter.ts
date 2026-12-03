import { readFileSync } from "node:fs";
import { mkdirSync, writeFileSync } from "node:fs";
import { basename, dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import ExcelJS from "exceljs";
import fg from "fast-glob";
import { parse as parseYaml } from "yaml";
import { detecterType } from "./schemas.js";

interface Mesure {
  id: string;
  intitule: string;
  resume: string;
  etiquette: string;
  reference: string;
  texte_officiel?: string;
}

interface Objectif {
  id: string;
  numero: number;
  titre: string;
  resume: string;
  applicable: string;
  reference: string;
  mesures: Mesure[];
}

interface Correspondance {
  source_mesure_id: string;
  cible_mesure_id: string;
  type: string;
  justification: string;
}

async function exporter(racineReferentiels: string, dossierExport: string): Promise<void> {
  const fichiers = await fg("**/*.yaml", {
    cwd: racineReferentiels,
    absolute: true,
  });

  const objectifsTous: { referentiel_id: string; objectif: Objectif; mesure: Mesure }[] = [];
  const correspondancesToutes: { source_ref: string; cible_ref: string; correspondance: Correspondance }[] = [];

  for (const f of fichiers) {
    const type = detecterType(basename(f));
    if (!type) continue;
    const donnees = parseYaml(readFileSync(f, "utf-8")) as Record<string, unknown>;

    if (type === "objectifs") {
      const refId = donnees.referentiel_id as string;
      const objectifs = donnees.objectifs as Objectif[];
      for (const obj of objectifs) {
        for (const m of obj.mesures) {
          objectifsTous.push({ referentiel_id: refId, objectif: obj, mesure: m });
        }
      }
    }

    if (type === "correspondances") {
      const srcRef = donnees.source_referentiel_id as string;
      const cibleRef = donnees.cible_referentiel_id as string;
      const corrs = donnees.correspondances as Correspondance[];
      for (const c of corrs) {
        correspondancesToutes.push({ source_ref: srcRef, cible_ref: cibleRef, correspondance: c });
      }
    }
  }

  mkdirSync(dossierExport, { recursive: true });

  // --- XLSX ---
  const classeur = new ExcelJS.Workbook();

  // Feuille Objectifs
  const feuilleObj = classeur.addWorksheet("Objectifs");
  feuilleObj.columns = [
    { header: "Référentiel", key: "ref", width: 15 },
    { header: "Objectif ID", key: "obj_id", width: 25 },
    { header: "N°", key: "numero", width: 5 },
    { header: "Titre", key: "titre", width: 30 },
    { header: "Résumé objectif", key: "resume_obj", width: 40 },
    { header: "Applicable", key: "applicable", width: 10 },
  ];
  const objectifsVus = new Set<string>();
  for (const { referentiel_id, objectif } of objectifsTous) {
    if (objectifsVus.has(objectif.id)) continue;
    objectifsVus.add(objectif.id);
    feuilleObj.addRow({
      ref: referentiel_id,
      obj_id: objectif.id,
      numero: objectif.numero,
      titre: objectif.titre,
      resume_obj: objectif.resume,
      applicable: objectif.applicable,
    });
  }

  // Feuille Mesures
  const feuilleMes = classeur.addWorksheet("Mesures");
  feuilleMes.columns = [
    { header: "Référentiel", key: "ref", width: 15 },
    { header: "Objectif", key: "obj_id", width: 25 },
    { header: "Mesure ID", key: "mesure_id", width: 30 },
    { header: "Intitulé", key: "intitule", width: 30 },
    { header: "Résumé", key: "resume", width: 50 },
    { header: "Étiquette", key: "etiquette", width: 10 },
    { header: "Référence", key: "reference", width: 20 },
  ];
  for (const { referentiel_id, objectif, mesure } of objectifsTous) {
    feuilleMes.addRow({
      ref: referentiel_id,
      obj_id: objectif.id,
      mesure_id: mesure.id,
      intitule: mesure.intitule,
      resume: mesure.resume,
      etiquette: mesure.etiquette,
      reference: mesure.reference,
    });
  }

  // Feuille Correspondances
  const feuilleCorr = classeur.addWorksheet("Correspondances");
  feuilleCorr.columns = [
    { header: "Source réf.", key: "src_ref", width: 15 },
    { header: "Source mesure", key: "src_mesure", width: 30 },
    { header: "Cible réf.", key: "cible_ref", width: 15 },
    { header: "Cible mesure", key: "cible_mesure", width: 30 },
    { header: "Type", key: "type", width: 15 },
    { header: "Justification", key: "justification", width: 50 },
  ];
  for (const { source_ref, cible_ref, correspondance: c } of correspondancesToutes) {
    feuilleCorr.addRow({
      src_ref: source_ref,
      src_mesure: c.source_mesure_id,
      cible_ref: cible_ref,
      cible_mesure: c.cible_mesure_id,
      type: c.type,
      justification: c.justification,
    });
  }

  const cheminXlsx = join(dossierExport, "referentiels.xlsx");
  await classeur.xlsx.writeFile(cheminXlsx);
  console.log(`XLSX exporté : ${cheminXlsx}`);

  // --- CSV ---
  function ligneCsv(valeurs: string[]): string {
    return valeurs.map((v) => `"${v.replace(/"/g, '""')}"`).join(",");
  }

  // CSV Objectifs
  const csvObjLignes = [ligneCsv(["Référentiel", "ID", "N°", "Titre", "Résumé", "Applicable"])];
  const csvObjVus = new Set<string>();
  for (const { referentiel_id, objectif } of objectifsTous) {
    if (csvObjVus.has(objectif.id)) continue;
    csvObjVus.add(objectif.id);
    csvObjLignes.push(
      ligneCsv([referentiel_id, objectif.id, String(objectif.numero), objectif.titre, objectif.resume, objectif.applicable]),
    );
  }
  const cheminCsvObj = join(dossierExport, "objectifs.csv");
  writeFileSync(cheminCsvObj, csvObjLignes.join("\n"), "utf-8");
  console.log(`CSV exporté : ${cheminCsvObj}`);

  // CSV Mesures
  const csvMesLignes = [ligneCsv(["Référentiel", "Objectif", "Mesure ID", "Intitulé", "Résumé", "Étiquette", "Référence"])];
  for (const { referentiel_id, objectif, mesure } of objectifsTous) {
    csvMesLignes.push(
      ligneCsv([referentiel_id, objectif.id, mesure.id, mesure.intitule, mesure.resume, mesure.etiquette, mesure.reference]),
    );
  }
  const cheminCsvMes = join(dossierExport, "mesures.csv");
  writeFileSync(cheminCsvMes, csvMesLignes.join("\n"), "utf-8");
  console.log(`CSV exporté : ${cheminCsvMes}`);

  // CSV Correspondances
  const csvCorrLignes = [ligneCsv(["Source réf.", "Source mesure", "Cible réf.", "Cible mesure", "Type", "Justification"])];
  for (const { source_ref, cible_ref, correspondance: c } of correspondancesToutes) {
    csvCorrLignes.push(
      ligneCsv([source_ref, c.source_mesure_id, cible_ref, c.cible_mesure_id, c.type, c.justification]),
    );
  }
  const cheminCsvCorr = join(dossierExport, "correspondances.csv");
  writeFileSync(cheminCsvCorr, csvCorrLignes.join("\n"), "utf-8");
  console.log(`CSV exporté : ${cheminCsvCorr}`);
}

// Exécution en ligne de commande
const __dirname = dirname(fileURLToPath(import.meta.url));
const racine = join(__dirname, "..", "..", "..", "referentiels");
const dossierExport = join(__dirname, "..", "..", "..", "exports");

await exporter(racine, dossierExport);
