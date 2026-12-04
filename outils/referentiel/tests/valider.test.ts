import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { valider } from "../src/valider.js";

const fixturesDir = join(import.meta.dirname, "fixtures");
const exempleDir = join(import.meta.dirname, "..", "..", "..", "referentiels", "exemple");

describe("valider", () => {
  it("valide l'exemple fictif sans erreur", async () => {
    const { erreurs } = await valider(exempleDir);
    expect(erreurs).toEqual([]);
  });

  it("détecte un identifiant dupliqué", async () => {
    const { erreurs } = await valider(join(fixturesDir, "id-duplique"));
    expect(erreurs.length).toBeGreaterThan(0);
    const msgDup = erreurs.find((e) => e.message.includes("dupliqué"));
    expect(msgDup).toBeDefined();
    expect(msgDup!.message).toContain("test-dup:obj-01:m-01");
  });

  it("détecte une correspondance vers une mesure inexistante", async () => {
    const { erreurs } = await valider(join(fixturesDir, "correspondance-inexistante"));
    expect(erreurs.length).toBeGreaterThan(0);
    const msgCorr = erreurs.find((e) => e.message.includes("inexistante"));
    expect(msgCorr).toBeDefined();
    expect(msgCorr!.message).toContain("test-corr:obj-99:m-99");
  });

  it("détecte une étiquette invalide", async () => {
    const { erreurs } = await valider(join(fixturesDir, "etiquette-invalide"));
    expect(erreurs.length).toBeGreaterThan(0);
    const msgEtiq = erreurs.find((e) => e.message.includes("enum"));
    expect(msgEtiq).toBeDefined();
  });

  it("détecte texte_officiel présent en mode résumé", async () => {
    const { erreurs } = await valider(join(fixturesDir, "texte-officiel-resume"));
    expect(erreurs.length).toBeGreaterThan(0);
    const msgTxt = erreurs.find((e) => e.message.includes("texte_officiel"));
    expect(msgTxt).toBeDefined();
  });

  it("détecte un champ obligatoire manquant", async () => {
    const { erreurs } = await valider(join(fixturesDir, "champ-manquant"));
    expect(erreurs.length).toBeGreaterThan(0);
    const msgReq = erreurs.find((e) => e.message.includes("required"));
    expect(msgReq).toBeDefined();
  });

  it("détecte une correspondance dans un dossier « correspondances » même sans préfixe dans le nom", async () => {
    const { erreurs } = await valider(join(fixturesDir, "correspondance-dossier"));
    expect(erreurs.length).toBeGreaterThan(0);
    const msgCorr = erreurs.find((e) => e.message.includes("inexistante"));
    expect(msgCorr).toBeDefined();
    expect(msgCorr!.message).toContain("test-dossier:obj-99:m-99");
  });
});
