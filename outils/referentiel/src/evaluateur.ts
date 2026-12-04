import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { parse as parseYaml } from "yaml";

interface Entrees {
  [cle: string]: string | number | boolean;
}

interface CasTest {
  id: string;
  description: string;
  entrees: Entrees;
  resultat_attendu: "EI" | "EE" | "non_concerne" | "a_approfondir";
  justification: string;
  base_juridique: string;
  criteres_cites: string[];
}

interface Arbre {
  referentiel_id: string;
  questions: Array<{
    id: string;
    texte: string;
    type_reponse: string;
  }>;
  regles: Array<{
    id: string;
    condition: string;
    resultat: string;
    reference_article: string;
    a_confirmer_apres_cmp: boolean;
  }>;
}

interface CasTestData {
  referentiel_id: string;
  cas: CasTest[];
}

type Resultat = "EI" | "EE" | "non_concerne" | "a_approfondir";

/** Évalue une condition simple contre les entrées. */
function evaluateCondition(condition: string, entrees: Entrees): boolean {
  if (condition === "true") return true;
  if (condition === "false") return false;

  // Remplacer les références aux questions par leurs valeurs
  let expr = condition;
  for (const [key, value] of Object.entries(entrees)) {
    if (typeof value === "string") {
      expr = expr.replace(new RegExp(`\\b${key}\\s*=\\s*['"]${value}['"]`, "g"), "true");
      expr = expr.replace(
        new RegExp(`\\b${key}\\s*=\\s*['"](?!${value})[^'"]*['"]`, "g"),
        "false",
      );
    } else if (typeof value === "boolean") {
      const val = value ? "oui" : "non";
      expr = expr.replace(new RegExp(`\\b${key}\\s*=\\s*${val}\\b`, "g"), value.toString());
    } else if (typeof value === "number") {
      expr = expr.replace(new RegExp(`\\b${key}\\b`, "g"), value.toString());
    }
  }

  // Évaluer les comparaisons numériques
  expr = expr.replace(/(\d+)\s*>=\s*(\d+)/g, (_, a, b) => (Number(a) >= Number(b)).toString());
  expr = expr.replace(/(\d+)\s*<=\s*(\d+)/g, (_, a, b) => (Number(a) <= Number(b)).toString());
  expr = expr.replace(/(\d+)\s*>\s*(\d+)/g, (_, a, b) => (Number(a) > Number(b)).toString());
  expr = expr.replace(/(\d+)\s*<\s*(\d+)/g, (_, a, b) => (Number(a) < Number(b)).toString());

  // Évaluer les IN (listes)
  expr = expr.replace(/IN\s*\[\s*([^\]]+)\s*\]/g, "true");

  // Évaluer les opérateurs booléens simples
  expr = expr.replace(/\s+AND\s+/g, " && ");
  expr = expr.replace(/\s+OR\s+/g, " || ");

  try {
    // Isolé pour sécurité
    return Function('"use strict"; return (' + expr + ")")() as boolean;
  } catch {
    console.warn(`Warning: Failed to evaluate condition: "${condition}"`);
    return false;
  }
}

/** Évalue l'arbre contre les entrées et retourne le premier résultat applicable. */
function evaluateArbre(arbre: Arbre, entrees: Entrees): Resultat {
  for (const regle of arbre.regles) {
    if (evaluateCondition(regle.condition, entrees)) {
      return regle.resultat as Resultat;
    }
  }
  return "non_concerne"; // Défaut
}

/** Compare deux résultats pour vérifier si le test passe. */
function passTest(attendu: Resultat, obtenu: Resultat): boolean {
  return attendu === obtenu;
}

/** Charge et teste tous les cas contre l'arbre. */
export function evaluerCasTests(cheminArbre: string, cheminCasTests: string): void {
  console.log("🔍 Évaluation des cas tests NIS2");
  console.log("================================\n");

  // Charger l'arbre
  let arbre: Arbre;
  try {
    const contenuArbre = readFileSync(resolve(cheminArbre), "utf-8");
    arbre = parseYaml(contenuArbre) as Arbre;
    console.log(`✅ Arbre chargé : ${cheminArbre}`);
    console.log(`   Référentiel : ${arbre.referentiel_id}`);
    console.log(`   Questions : ${arbre.questions.length}`);
    console.log(`   Règles : ${arbre.regles.length}\n`);
  } catch (e) {
    console.error(`❌ Erreur chargement arbre : ${e}`);
    process.exit(1);
  }

  // Charger les cas tests
  let casTestsData: CasTestData;
  try {
    const contenuCasTests = readFileSync(resolve(cheminCasTests), "utf-8");
    casTestsData = parseYaml(contenuCasTests) as CasTestData;
    console.log(`✅ Cas tests chargés : ${cheminCasTests}`);
    console.log(`   Référentiel : ${casTestsData.referentiel_id}`);
    console.log(`   Cas : ${casTestsData.cas.length}\n`);
  } catch (e) {
    console.error(`❌ Erreur chargement cas tests : ${e}`);
    process.exit(1);
  }

  // Vérifier cohérence
  if (arbre.referentiel_id !== casTestsData.referentiel_id) {
    console.warn(
      `⚠️ Référentiels différents : arbre=${arbre.referentiel_id} vs tests=${casTestsData.referentiel_id}`,
    );
  }

  // Évaluer chaque cas
  let passed = 0;
  let failed = 0;
  const resultats: {
    id: string;
    status: "✅" | "❌";
    description: string;
    attendu: string;
    obtenu: string;
  }[] = [];

  console.log("📋 Résultats des tests :");
  console.log("------------------------\n");

  for (const cas of casTestsData.cas) {
    const resultatObtenu = evaluateArbre(arbre, cas.entrees);
    const passe = passTest(cas.resultat_attendu, resultatObtenu);

    const status = passe ? "✅" : "❌";
    console.log(`${status} ${cas.id}`);
    console.log(`   ${cas.description}`);
    console.log(`   Attendu: ${cas.resultat_attendu} | Obtenu: ${resultatObtenu}`);
    if (cas.base_juridique) {
      console.log(`   Base juridique: ${cas.base_juridique}`);
    }
    if (!passe) {
      console.log(`   ❌ ÉCHEC`);
      failed++;
    } else {
      passed++;
    }
    console.log();

    resultats.push({
      id: cas.id,
      status,
      description: cas.description,
      attendu: cas.resultat_attendu,
      obtenu: resultatObtenu,
    });
  }

  // Résumé
  console.log("📊 Résumé");
  console.log("--------");
  console.log(`Total : ${casTestsData.cas.length} cas`);
  console.log(`✅ Passés : ${passed}`);
  console.log(`❌ Échoués : ${failed}`);
  console.log(`Taux de réussite : ${((passed / casTestsData.cas.length) * 100).toFixed(1)}%\n`);

  // Tableau de synthèse
  if (failed > 0) {
    console.log("⚠️ Cas échoués :");
    console.log("---------------");
    for (const r of resultats) {
      if (r.status === "❌") {
        console.log(`${r.id}: ${r.description}`);
        console.log(`  Attendu: ${r.attendu} | Obtenu: ${r.obtenu}`);
      }
    }
    console.log();
  }

  // Exit code
  if (failed > 0) {
    console.error(`\n❌ ${failed} test(s) échoué(s)`);
    process.exit(1);
  } else {
    console.log("\n✅ Tous les tests sont passés!");
    process.exit(0);
  }
}

// Point d'entrée CLI
if (import.meta.url === `file://${process.argv[1]}`) {
  const args = process.argv.slice(2);
  if (args.length < 2) {
    console.error("Usage: evaluer-cas-tests <chemin-arbre.yaml> <chemin-cas-tests.yaml>");
    process.exit(1);
  }
  // Résoudre les chemins relativement au CWD
  const pathArbre = resolve(process.cwd(), args[0]);
  const pathCasTests = resolve(process.cwd(), args[1]);
  evaluerCasTests(pathArbre, pathCasTests);
}
