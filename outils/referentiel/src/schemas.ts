import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const schemaDir = join(__dirname, "..", "..", "..", "referentiels", "schema");

export function chargerSchema(nom: string): Record<string, unknown> {
  const chemin = join(schemaDir, nom);
  return JSON.parse(readFileSync(chemin, "utf-8"));
}

export const SCHEMAS = {
  referentiel: "referentiel.schema.json",
  objectifs: "objectifs.schema.json",
  correspondances: "correspondances.schema.json",
  assujettissement: "assujettissement.schema.json",
  modele: "modele.schema.json",
} as const;

export type TypeSchema = keyof typeof SCHEMAS;

/** Détecte le type de schéma d'après le nom de fichier YAML. */
export function detecterType(nomFichier: string): TypeSchema | null {
  if (nomFichier === "referentiel.yaml") return "referentiel";
  if (nomFichier === "objectifs.yaml") return "objectifs";
  if (nomFichier.startsWith("correspondances")) return "correspondances";
  if (nomFichier === "assujettissement.yaml") return "assujettissement";
  if (nomFichier === "modele.yaml") return "modele";
  return null;
}
