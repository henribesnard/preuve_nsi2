#!/usr/bin/env node

import { readFileSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { parse as parseYaml } from "yaml";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const projectRoot = resolve(__dirname, "../../..");

function evaluateCondition(condition, entrees) {
  if (condition === "true") return true;
  if (condition === "false") return false;

  let expr = condition;
  
  // Remplacer CHAQUE clé d'entrée, les plus longues d'abord (pour éviter les remplacements partiels)
  const sortedKeys = Object.keys(entrees).sort((a, b) => b.length - a.length);
  
  for (const key of sortedKeys) {
    const value = entrees[key];
    
    if (typeof value === "string") {
      // Remplacer: key = "value" par true (si match) ou false (si non-match)
      const escapedKey = key.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const escapedValue = value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      
      // Cas 1: key = "exact_value" (quoted string)
      const exactPattern = new RegExp(`${escapedKey}\\s*=\\s*["']${escapedValue}["']`, "g");
      expr = expr.replace(exactPattern, "true");
      
      // Cas 2: key = exact_value (non-quoted, ex: q-secteur-essentiel = oui)
      const unquotedPattern = new RegExp(`${escapedKey}\\s*=\\s*${escapedValue}(?![\\w-])`, "g");
      expr = expr.replace(unquotedPattern, "true");
      
      // Cas 3: key = "other" (not matching) 
      const otherPattern = new RegExp(`${escapedKey}\\s*=\\s*["']([^"']*)['"']`, "g");
      expr = expr.replace(otherPattern, "false");
      
    } else if (typeof value === "boolean") {
      const val = value ? "oui" : "non";
      const otherVal = !value ? "oui" : "non";
      
      const escapedKey = key.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      
      // Cas 1: key = oui
      const truePattern = new RegExp(`${escapedKey}\\s*=\\s*${val}(?![\\w-])`, "g");
      expr = expr.replace(truePattern, "true");
      
      // Cas 2: key = non
      const falsePattern = new RegExp(`${escapedKey}\\s*=\\s*${otherVal}(?![\\w-])`, "g");
      expr = expr.replace(falsePattern, "false");
      
    } else if (typeof value === "number") {
      // Remplacer: key par (value) pour éviter les interprétations comme opérateurs
      const escapedKey = key.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      // Match key when not preceded/followed by word chars or hyphens
      const numPattern = new RegExp(`(?<![\\w-])${escapedKey}(?![\\w-])`, "g");
      expr = expr.replace(numPattern, `(${value})`);
    }
  }

  // Évaluer les comparaisons numériques
  expr = expr.replace(/(\d+(?:\.\d+)?)\s*>=\s*(\d+(?:\.\d+)?)/g, (_, a, b) => (Number(a) >= Number(b)).toString());
  expr = expr.replace(/(\d+(?:\.\d+)?)\s*<=\s*(\d+(?:\.\d+)?)/g, (_, a, b) => (Number(a) <= Number(b)).toString());
  expr = expr.replace(/(\d+(?:\.\d+)?)\s*>\s*(\d+(?:\.\d+)?)/g, (_, a, b) => (Number(a) > Number(b)).toString());
  expr = expr.replace(/(\d+(?:\.\d+)?)\s*<\s*(\d+(?:\.\d+)?)/g, (_, a, b) => (Number(a) < Number(b)).toString());

  // Gérer les opérateurs IN
  expr = expr.replace(/IN\s*\[\s*([^\]]+)\s*\]/g, "true");

  // Remplacer les opérateurs logiques
  expr = expr.replace(/\s+AND\s+/g, " && ");
  expr = expr.replace(/\s+OR\s+/g, " || ");
  expr = expr.replace(/\s+NOT\s+/g, " !");

  try {
    return Function('"use strict"; return (' + expr + ")")();
  } catch (err) {
    // Silentement retourner false en cas d'erreur d'évaluation
    return false;
  }
}

function escapeRegex(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function evaluateArbre(arbre, entrees) {
  for (const regle of arbre.regles) {
    if (evaluateCondition(regle.condition, entrees)) {
      return regle.resultat;
    }
  }
  return "non_concerne";
}

function passTest(attendu, obtenu) {
  return attendu === obtenu;
}

function evaluerCasTests(cheminArbre, cheminCasTests) {
  console.log("🔍 Évaluation des cas tests NIS2");
  console.log("================================\n");

  const arbreAbsolu = resolve(projectRoot, cheminArbre);
  const casTestsAbsolu = resolve(projectRoot, cheminCasTests);

  let arbre;
  try {
    const contenuArbre = readFileSync(arbreAbsolu, "utf-8");
    arbre = parseYaml(contenuArbre);
    console.log(`✅ Arbre chargé : ${cheminArbre}`);
    console.log(`   Référentiel : ${arbre.referentiel_id}`);
    console.log(`   Questions : ${arbre.questions.length}`);
    console.log(`   Règles : ${arbre.regles.length}\n`);
  } catch (e) {
    console.error(`❌ Erreur chargement arbre : ${e}`);
    process.exit(1);
  }

  let casTestsData;
  try {
    const contenuCasTests = readFileSync(casTestsAbsolu, "utf-8");
    casTestsData = parseYaml(contenuCasTests);
    console.log(`✅ Cas tests chargés : ${cheminCasTests}`);
    console.log(`   Référentiel : ${casTestsData.referentiel_id}`);
    console.log(`   Cas : ${casTestsData.cas.length}\n`);
  } catch (e) {
    console.error(`❌ Erreur chargement cas tests : ${e}`);
    process.exit(1);
  }

  if (arbre.referentiel_id !== casTestsData.referentiel_id) {
    console.warn(
      `⚠️ Référentiels différents : arbre=${arbre.referentiel_id} vs tests=${casTestsData.referentiel_id}`,
    );
  }

  let passed = 0;
  let failed = 0;
  const failedTests = [];

  console.log("📋 Résultats des tests :");
  console.log("------------------------\n");

  for (let i = 0; i < casTestsData.cas.length; i++) {
    const cas = casTestsData.cas[i];
    const resultatObtenu = evaluateArbre(arbre, cas.entrees);
    const passe = passTest(cas.resultat_attendu, resultatObtenu);

    const status = passe ? "✅" : "❌";
    console.log(`${status} ${cas.id}`);
    console.log(`   ${cas.description}`);
    console.log(`   Attendu: ${cas.resultat_attendu} | Obtenu: ${resultatObtenu}`);
    if (!passe) {
      failed++;
      failedTests.push({ id: cas.id, attendu: cas.resultat_attendu, obtenu: resultatObtenu });
    } else {
      passed++;
    }
    // Afficher les premiers 5 et les échoués
    if (i < 5 || !passe) {
      console.log();
    }
  }

  console.log("\n📊 Résumé");
  console.log("--------");
  console.log(`Total : ${casTestsData.cas.length} cas`);
  console.log(`✅ Passés : ${passed}`);
  console.log(`❌ Échoués : ${failed}`);
  console.log(
    `Taux de réussite : ${((passed / casTestsData.cas.length) * 100).toFixed(1)}%\n`,
  );

  if (failed > 0) {
    console.log("⚠️ Cas échoués :");
    console.log("---------------");
    for (const r of failedTests) {
      console.log(`${r.id}: Attendu ${r.attendu} | Obtenu ${r.obtenu}`);
    }
    console.log();
  }

  if (failed > 0) {
    console.error(`\n❌ ${failed} test(s) échoué(s)`);
    process.exit(1);
  } else {
    console.log("\n✅ Tous les tests sont passés!");
    process.exit(0);
  }
}

const args = process.argv.slice(2);
if (args.length < 2) {
  console.error("Usage: node run-evaluator.js <chemin-arbre.yaml> <chemin-cas-tests.yaml>");
  process.exit(1);
}
evaluerCasTests(args[0], args[1]);
