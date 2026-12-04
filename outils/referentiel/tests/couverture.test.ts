import { join } from "node:path";

import { describe, expect, it } from "vitest";

import { calculerCouverture } from "../src/couverture.js";

const fixturesDir = join(import.meta.dirname, "fixtures");
const exempleDir = join(import.meta.dirname, "..", "..", "..", "referentiels", "exemple");
const referentielsDir = join(import.meta.dirname, "..", "..", "..", "referentiels");

describe("calculerCouverture", () => {
  it("calcule la couverture de l'exemple fictif 1.0 -> 1.1", async () => {
    const resultats = await calculerCouverture(exempleDir);
    expect(resultats).toHaveLength(1);
    const r = resultats[0];
    expect(r.sourceReferentielId).toBe("fictif-1.0");
    expect(r.cibleReferentielId).toBe("fictif-1.1");
    expect(r.mesuresSourceTotal).toBe(4);
    expect(r.mesuresSourceLiees).toBe(4);
    expect(r.mesuresCibleTotal).toBe(5);
    expect(r.mesuresCibleLiees).toBe(4);
    expect(r.ciblesSansCorrespondance).toEqual(["fictif-1.1:obj-01:m-03"]);
    expect(r.sourcesSansCorrespondance).toEqual([]);
  });

  it("repère la variante de test recyf-2.5-test et ses cas fictifs", async () => {
    const resultats = await calculerCouverture(referentielsDir);
    const r = resultats.find((x) => x.fichier === "correspondances/recyf-2.5__recyf-2.5-test.yaml");
    expect(r).toBeDefined();
    expect(r!.sourceReferentielId).toBe("recyf-2.5");
    expect(r!.cibleReferentielId).toBe("recyf-2.5-test");
    expect(r!.mesuresSourceTotal).toBe(152);
    expect(r!.mesuresSourceLiees).toBe(4);
    expect(r!.mesuresCibleTotal).toBe(5);
    expect(r!.mesuresCibleLiees).toBe(4);
    // Ajout fictif : présent dans la cible, sans lien.
    expect(r!.ciblesSansCorrespondance).toEqual(["recyf-2.5-test:obj-02:m-06"]);
    // Suppression fictive : 2.A.2-EE supprimée, donc sans correspondance côté source.
    expect(r!.sourcesSansCorrespondance).toContain("recyf-2.5:obj-02:m-02");
  });

  it("renvoie une liste vide sans table de correspondances", async () => {
    const resultats = await calculerCouverture(join(fixturesDir, "champ-manquant"));
    expect(resultats).toEqual([]);
  });
});
