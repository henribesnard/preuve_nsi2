import { execSync } from "node:child_process";
import { dirname, join, resolve } from "node:path";
import { describe, expect, it } from "vitest";

// Calculer le projectRoot en remontant depuis __dirname (outils/referentiel/tests) jusqu'à la racine
const __dirname = dirname(import.meta.filename);
const projectRoot = resolve(__dirname, "..", "..", "..");

describe("Évaluateur des cas tests NIS2", () => {
  it("évalue tous les cas tests avec succès", () => {
    const evaluatorPath = join(__dirname, "..", "bin", "run-evaluator.js");
    const arbrePath = join(projectRoot, "referentiels", "assujettissement", "2026-12", "arbre.yaml");
    const casTestsPath = join(projectRoot, "referentiels", "assujettissement", "2026-12", "cas-tests.yaml");

    try {
      const output = execSync(`node "${evaluatorPath}" "${arbrePath}" "${casTestsPath}"`, {
        cwd: projectRoot,
        encoding: "utf-8",
      });
      
      // Vérifier que tous les tests ont passé (code de sortie 0)
      expect(output).toContain("✅ Tous les tests sont passés");
    } catch (error: any) {
      // execSync lance une exception si le code de sortie n'est pas 0
      throw new Error(`Évaluateur a échoué:\n${error.stdout}\n${error.stderr}`);
    }
  });
});
