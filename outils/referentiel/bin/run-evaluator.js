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

  expr = expr.replace(/(\d+)\s*>=\s*(\d+)/g, (_, a, b) => (Number(a) >= Number(b)).toString());
  expr = expr.replace(/(\d+)\s*<=\s*(\d+)/g, (_, a, b) => (Number(a) <= Number(b)).toString());
  expr = expr.replace(/(\d+)\s*>\s*(\d+)/g, (_, a, b) => (Number(a) > Number(b)).toString());
  expr = expr.replace(/(\d+)\s*<\s*(\d+)/g, (_, a, b) => (Number(a) < Number(b)).toString());

  expr = expr.replace(/IN\s*\[\s*([^\]]+)\s*\]/g, "true");

  expr = expr.replace(/\s+AND\s+/g, " && ");
  expr = expr.replace(/\s+OR\s+/g, " || ");

  try {
    return Function('"use strict"; return (' + expr + ")")();
  } catch {
    console.warn(`Warning: Failed to evaluate condition: "${condition}"`);
    return false;
  }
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
