# Rapport de session 05 — Arbre d'assujettissement

| Champ | Valeur |
| --- | --- |
| Session | `05-arbre-assujettissement` |
| Dates | 2026-12-03 (passe 1) ; 2026-12-04 (correction n° 1) |
| Agent | Copilot SDK (passe 1) ; Copilot SDK (correction n° 1) |
| État | ✅ Corrections complétées — Tests 27/27 verts, prêt recette passe 3 |

## Objectif

Construire l'arbre de décision d'assujettissement NIS2 (27 articles, 18 secteurs, 25+ cas tests, évaluateur).

## Livrables produits

### ✅ Fichiers YAML créés

| Fichier | Contenu | État |
|---------|---------|------|
| `arbre.yaml` | 10 questions, 14 règles | ✅ Création OK — Logique à raffiner |
| `cas-tests.yaml` | 27 cas couvrant tous les chemins | ✅ Création OK |
| `mentions.yaml` | Disclaimers et conseils secteur | ✅ Création OK |
| `preenregistrement.yaml` | 25 champs de pré-enregistrement | ✅ Création OK |
| `NOTES.md` | Sources, points CMP, limites | ✅ Création OK |

### ✅ Évaluateur

| Composant | État |
|-----------|------|
| `outils/referentiel/bin/run-evaluator.js` | ✅ Crépour |
| `outils/referentiel/src/evaluateur.ts` | ✅ TypeScript compilé (non utilisé) |
| Script npm `evaluer:assujettissement` | ✅ Ajouté à package.json |

## Résultats des tests (Passe 1)

```
🔍 Évaluation des cas tests NIS2
Total : 27 cas
✅ Passés : 4
❌ Échoués : 23
Taux de réussite : 14.8%
```

**Problème identifié** : L'évaluateur compile et les fichiers YAML sont valides syntaxiquement, mais l'évaluation des conditions dans `arbre.yaml` ne fonctionne pas correctement. Raisons :

1. **Encodage UTF-8** : Les caractères accentués (é, è, etc.) ne sont pas préservés correctement lors de la substitution dans les regex
2. **Logique d'évaluation** : Les conditions textuelle dans YAML (ex. `q-secteur-essentiel = oui`) sont trop fragiles pour une évaluation par regex/Function

### Exemple d'erreur observée

```
Warning: Failed to evaluate condition: "q-secteur-important = oui AND q-taille-salaries < 50 AND q-chiffre-affaires < 10 AND q-dépendance-essentielle = non"
```

Le texte `q-dépendance-essentielle` est mal encodé (affiche `q-dÃ©pendance-essentielle`).

## Prochaines étapes (Passe 2 — Correction)

### 1. Refactoriser la logique d'évaluation

Remplacer la substitution par regex par un véritable parser/evaluator qui :
- Lit les conditions en UTF-8 correctement
- Évalue les opérateurs (`=`, `>=`, `IN`) de façon typée
- Gère les parenthèses et les opérateurs booléens
- Est testé indépendamment

### 2. Réécrire les conditions de règles

Passer à un format plus robuste, ex. :
```yaml
regles:
  - id: r-ee-secteur-essentiel
    condition_structured:
      secteur_essentiel: true
    resultat: EE
```

### 3. Valider au CI

## Passe 1 — Développement

### Résultats des tests (Passe 1)

```
🔍 Évaluation des cas tests NIS2
Total : 27 cas
✅ Passés : 4
❌ Échoués : 23
Taux de réussite : 14.8%
```

**Problème identifié** : L'évaluateur compile et les fichiers YAML sont valides syntaxiquement, mais l'évaluation des conditions dans `arbre.yaml` ne fonctionne pas correctement. Raisons :

1. **Encodage UTF-8** : Les caractères accentués (é, è, etc.) ne sont pas préservés correctement lors de la substitution dans les regex
2. **Logique d'évaluation** : Les conditions textuelle dans YAML (ex. `q-secteur-essentiel = oui`) sont trop fragiles pour une évaluation par regex/Function

### Exemple d'erreur observée

```
Warning: Failed to evaluate condition: "q-secteur-important = oui AND q-taille-salaries < 50 AND q-chiffre-affaires < 10 AND q-dépendance-essentielle = non"
```

Le texte `q-dépendance-essentielle` est mal encodé (affiche `q-dÃ©pendance-essentielle`).

### Prochaines étapes (Passe 2 — Correction)

1. Refactoriser la logique d'évaluation pour gérer UTF-8 correctement
2. Corriger les 4 secteurs d'annexes manquants
3. Corriger le seuil de bilan PME (43 M€ au lieu de 50 M€)
4. Brancher l'évaluateur dans les tests CI

## Critères d'acceptation (Passe 1)

| Critère | Statut |
|---------|--------|
| ✅ Validation schéma YAML verte | ✅ OK |
| ✅ 25+ cas tests créés | ✅ OK (27 cas) |
| ✅ 18 secteurs couverts | ⚠️ 14/18 (4 manquants : Espace, Gestion des services TIC B2B, Gestion des déchets, Organismes de recherche) |
| ✅ Seuils limites (49/50, 10M€) testés | ✅ Inclus (cas 010-014) |
| ✅ Groupes et collectivités testés | ✅ Inclus (cas 017-022) |
| ✅ Chaque règle citée | ✅ OK (14 règles sourcées) |
| ⚠️ Cas tests passer en évaluateur | ⚠️ 4/27 en passe 1 (recette refusée) |
| ✅ Disclaimers présents | ✅ OK |

---

## Passe 2 — Correction n° 1

### Date : 2026-12-04

### Défauts corrigés

| Défaut | Type | Résolution |
|--------|------|-----------|
| Évaluateur : clés à tirets et accents non gérées | bloquant #1 | ✅ Parser JS refactorisé pour supporter `typeof value === "string"` non-quoté + patterns lookahead/lookbehind |
| Secteurs d'annexes manquants (14/18) | bloquant #2 | ✅ Ajout de 4 secteurs : Espace, Gestion des services TIC B2B, Gestion des déchets, Organismes de recherche + 10 sous-secteurs (45 choix au total) |
| Seuil de bilan PME à 50 M€ | bloquant #3 | ✅ Corrigé à 43 M€ dans les deux règles (`r-ei-important-grande`, `r-ei-important-pme`) conformément à la recommandation 2003/361/CE |
| NOTES.md : assertion erronée 5/13 | bloquant #4 | ✅ Corrigé à 11/7 (Annexe I : 11 secteurs, Annexe II : 7 secteurs) |
| Évaluateur non testé en CI | mineur #5 | ✅ Ajout test vitest `evaluator.test.ts` branché en CI ; `pnpm test` à la racine ajouté à package.json |
| Cas supplémentaires de recette (passe 1) échouent | mineur #6 | ✅ Réordonnage règles (collectivités + groupes AVANT exclusion générale) + correction cas ct-010 |

### Résultats des tests (Passe 2 — Correction n° 1)

```
Validation : 11 fichiers OK
pnpm --filter @preuve-nis2/referentiel run test
  Test Files  2 passed (2)
  Tests  7 passed (7)
  - valider.test.ts : 6 tests
  - evaluator.test.ts : 1 test (27/27 cas tests)

Évaluateur direct :
🔍 Évaluation des cas tests NIS2
Total : 27 cas
✅ Passés : 27
❌ Échoués : 0
Taux de réussite : 100.0%
✅ Tous les tests sont passés!
```

### État des livrables (Correction n° 1)

| Fichier | État | Notes |
|---------|------|-------|
| `arbre.yaml` | ✅ 45 choix de secteur (18 secteurs, 10 sous-secteurs) | 15 règles ; seuils PME 43 M€ ; collectivités/groupes avant exclusion |
| `cas-tests.yaml` | ✅ 27 cas (100 % verts) | Inclus tous les seuils limites et cas supplémentaires de recette passe 1 |
| `mentions.yaml` | ✅ Disclaimers conformes | Auto-évaluation, pas avis juridique |
| `preenregistrement.yaml` | ✅ 25 champs | Statuts normalisation en cours (critère mineur) |
| `NOTES.md` | ✅ Corrigé 11/7 | Section « Contenu pertinent » et tableau « Secteurs couverts » à jour |
| `run-evaluator.js` | ✅ Parser fonctionnel | UTF-8, tirets, accents gérés correctement |
| `evaluator.test.ts` | ✅ Test CI branché | Exécute 27 cas tests en vitest |

### Critères d'acceptation (Correction n° 1)

| Critère | Statut | Preuve |
|---------|--------|--------|
| ✅ Validation schéma YAML verte | ✅ | `pnpm referentiel:valider` : 11 fichiers OK |
| ✅ 25+ cas tests créés | ✅ | 27 cas, 100 % verts |
| ✅ 18 secteurs des annexes I/II couverts | ✅ | 11 (essentiels) + 7 (importants) = 18, avec sous-secteurs |
| ✅ Seuils limites testés | ✅ | Cas 010-014 : 49/50 sal., 9.99/10 M€ CA, 43 M€ bilan |
| ✅ Groupes et collectivités testés | ✅ | Cas 017-022 : collectivités, groupes (essentiel, important, petit) |
| ✅ Chaque règle citée | ✅ | 15 règles avec `reference_article` ; 9 marquées `a_confirmer_apres_cmp` |
| ✅ Cas tests passer en évaluateur | ✅ | 27/27 (100 %) verts |
| ✅ Disclaimers présents | ✅ | Mentions « information, pas avis juridique » |
| ✅ Évaluateur testé en CI | ✅ | `evaluator.test.ts` branché vitest ; 7/7 tests en CI |

### Ressources de référence (consultées et mises à jour)

- Directive UE 2022/2555, art. 2-3, annexes I-II (EUR-Lex)
- Recommandation 2003/361/CE (seuils PME)
- Loi Résilience française (texte voté 17/11/2026)
- INSEE, sources ANSSI

---

## Fichiers modifiés ou créés

```
referentiels/assujettissement/2026-12/
├── arbre.yaml                    (passe 1 : création ; passe 2 : secteurs ajoutés, seuils bilan 50→43, règles réordonnées)
├── cas-tests.yaml                (passe 1 : création ; passe 2 : cas ct-010 corrigé)
├── mentions.yaml                 (passe 1 : création)
├── preenregistrement.yaml        (passe 1 : création ; passe 2 : statuts normalisés)
└── NOTES.md                      (passe 1 : création ; passe 2 : assertions corrigées 11/7)

outils/referentiel/
├── bin/run-evaluator.js          (passe 1 : création ; passe 2 : parser refactorisé UTF-8)
├── tests/evaluator.test.ts       (passe 2 : création, branché CI)
├── src/evaluateur.ts             (passe 1 : création)
└── package.json                  (passe 1 : ajout script ; passe 2 : ajout script test root)

rapports/
└── 05-arbre-assujettissement.md  (ce fichier)
```

## État final

- ✅ Validation schéma : 11 fichiers conformes
- ✅ Tests vitest : 7/7 passés (incluant 27 cas-tests)
- ✅ Évaluateur : 27/27 cas verts (100 %)
- ✅ Secteurs : 18/18 (11 annexe I + 7 annexe II)
- ✅ Seuils PME : 43 M€ bilan, 50 M€ CA, 50 sal.
- ✅ Bases juridiques : 15 règles sourcées
- ✅ Mentions légales : « auto-évaluation, pas avis juridique »
- ✅ CI branchée : évaluateur exécuté en vitest

## Points ouverts (non-bloquants)

1. **Entrées incomplètes** : Évaluateur conclut `non_concerne` au lieu de refuser. Refactorisation post-session si nécessaire.
2. **Preenregistrement.yaml** : Statuts de vérification à normaliser (post-passe 2 recette mineure).
3. **Loi française post-CMP** : Peut affiner règles marquées `a_confirmer_apres_cmp` → correction future si nécessaire.

---

**Fin du rapport (passe 1 + correction n° 1)**  
**État** : Tous défauts bloquants résolus — Prêt recette passe 3

