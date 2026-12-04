import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import Ajv2020 from "ajv/dist/2020.js";
import addFormats from "ajv-formats";
import { describe, expect, it } from "vitest";
import { parse as parseYaml } from "yaml";

const schemasDir = resolve(import.meta.dirname, "..", "..", "..", "referentiels", "schema");
const modelesDir = resolve(import.meta.dirname, "..", "..", "..", "modeles");

function chargerSchema() {
  const contenuSchema = readFileSync(resolve(schemasDir, "modele.schema.json"), "utf-8");
  return JSON.parse(contenuSchema);
}

function validerModele(contenuYaml: string, nomFichier: string) {
  const ajv = new Ajv2020({ allErrors: true, strict: false });
  addFormats(ajv);
  const schema = chargerSchema();
  const donnees = parseYaml(contenuYaml);
  
  const valide = ajv.validate(schema, donnees);
  if (!valide) {
    return {
      valide: false,
      erreurs: ajv.errors?.map(e => `${e.keyword}: ${e.message} (${e.instancePath || "/"})`) || []
    };
  }
  return { valide: true, erreurs: [] };
}

describe("modeles — validation schéma", () => {
  it("incident/registre.yaml est valide", () => {
    const contenu = readFileSync(resolve(modelesDir, "incident", "registre.yaml"), "utf-8");
    const { valide, erreurs } = validerModele(contenu, "registre.yaml");
    expect(valide).toBe(true);
    if (!valide) {
      console.error("Erreurs:", erreurs);
    }
  });

  it("incident/qualification.yaml est valide", () => {
    const contenu = readFileSync(resolve(modelesDir, "incident", "qualification.yaml"), "utf-8");
    const { valide, erreurs } = validerModele(contenu, "qualification.yaml");
    expect(valide).toBe(true);
    if (!valide) {
      console.error("Erreurs:", erreurs);
    }
  });

  it("incident/alerte-24h.yaml est valide", () => {
    const contenu = readFileSync(resolve(modelesDir, "incident", "alerte-24h.yaml"), "utf-8");
    const { valide, erreurs } = validerModele(contenu, "alerte-24h.yaml");
    expect(valide).toBe(true);
    if (!valide) {
      console.error("Erreurs:", erreurs);
    }
  });

  it("incident/notification-72h.yaml est valide", () => {
    const contenu = readFileSync(resolve(modelesDir, "incident", "notification-72h.yaml"), "utf-8");
    const { valide, erreurs } = validerModele(contenu, "notification-72h.yaml");
    expect(valide).toBe(true);
    if (!valide) {
      console.error("Erreurs:", erreurs);
    }
  });

  it("incident/rapport-final-1-mois.yaml est valide", () => {
    const contenu = readFileSync(resolve(modelesDir, "incident", "rapport-final-1-mois.yaml"), "utf-8");
    const { valide, erreurs } = validerModele(contenu, "rapport-final-1-mois.yaml");
    expect(valide).toBe(true);
    if (!valide) {
      console.error("Erreurs:", erreurs);
    }
  });

  it("rapport-direction/variables.yaml est valide", () => {
    const contenu = readFileSync(resolve(modelesDir, "rapport-direction", "variables.yaml"), "utf-8");
    const { valide, erreurs } = validerModele(contenu, "variables.yaml");
    expect(valide).toBe(true);
    if (!valide) {
      console.error("Erreurs:", erreurs);
    }
  });

  it("fournisseurs/questionnaire.yaml est valide", () => {
    const contenu = readFileSync(resolve(modelesDir, "fournisseurs", "questionnaire.yaml"), "utf-8");
    const { valide, erreurs } = validerModele(contenu, "questionnaire.yaml");
    expect(valide).toBe(true);
    if (!valide) {
      console.error("Erreurs:", erreurs);
    }
  });
});

describe("modeles — cohérence variables", () => {
  function extraireVariablesMarkdown(contenuMd: string): Set<string> {
    const regex = /\{\{\s*#?([a-zA-Z_][a-zA-Z0-9_]*)\s*\}\}|\{\{\s*([a-zA-Z_][a-zA-Z0-9_]*)\s*\}\}/g;
    const variables = new Set<string>();
    let match;
    while ((match = regex.exec(contenuMd)) !== null) {
      const varName = match[1] || match[2];
      if (varName) {
        variables.add(varName);
      }
    }
    return variables;
  }

  function chargerVariablesYaml(contenuYaml: string): Set<string> {
    const donnees = parseYaml(contenuYaml);
    const variables = donnees.variables || [];
    return new Set(variables.map((v: Record<string, unknown>) => v.nom));
  }

  it("alerte-24h : variables du Markdown sont déclarées dans le YAML", () => {
    const contenuYaml = readFileSync(resolve(modelesDir, "incident", "alerte-24h.yaml"), "utf-8");
    const contenuMd = readFileSync(resolve(modelesDir, "incident", "alerte-24h.md"), "utf-8");
    
    const varsYaml = chargerVariablesYaml(contenuYaml);
    const varsMd = extraireVariablesMarkdown(contenuMd);
    
    // Les variables utilisées dans le Markdown doivent être déclarées dans le YAML
    for (const varMd of varsMd) {
      expect(varsYaml.has(varMd)).toBe(true);
    }
  });

  it("notification-72h : variables du Markdown sont déclarées dans le YAML", () => {
    const contenuYaml = readFileSync(resolve(modelesDir, "incident", "notification-72h.yaml"), "utf-8");
    const contenuMd = readFileSync(resolve(modelesDir, "incident", "notification-72h.md"), "utf-8");
    
    const varsYaml = chargerVariablesYaml(contenuYaml);
    const varsMd = extraireVariablesMarkdown(contenuMd);
    
    for (const varMd of varsMd) {
      expect(varsYaml.has(varMd)).toBe(true);
    }
  });

  it("rapport-final-1-mois : variables du Markdown sont déclarées dans le YAML", () => {
    const contenuYaml = readFileSync(resolve(modelesDir, "incident", "rapport-final-1-mois.yaml"), "utf-8");
    const contenuMd = readFileSync(resolve(modelesDir, "incident", "rapport-final-1-mois.md"), "utf-8");
    
    const varsYaml = chargerVariablesYaml(contenuYaml);
    const varsMd = extraireVariablesMarkdown(contenuMd);
    
    for (const varMd of varsMd) {
      expect(varsYaml.has(varMd)).toBe(true);
    }
  });

  it("rapport-direction/gabarit.md : variables du Markdown sont déclarées dans le YAML", () => {
    const contenuYaml = readFileSync(resolve(modelesDir, "rapport-direction", "variables.yaml"), "utf-8");
    const contenuMd = readFileSync(resolve(modelesDir, "rapport-direction", "gabarit.md"), "utf-8");
    
    const varsYaml = chargerVariablesYaml(contenuYaml);
    const varsMd = extraireVariablesMarkdown(contenuMd);
    
    for (const varMd of varsMd) {
      expect(varsYaml.has(varMd)).toBe(true);
    }
  });
});
