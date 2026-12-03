# Rapport de recette — [S-01] Format du référentiel en données

| Champ | Valeur |
| --- | --- |
| Session | `sessions/01-format-referentiel.recette.md` |
| Type | Recette n° 1 |
| Date | 2026-12-03 |
| Agent | Claude Opus 4.6 via Claude Code (VS Code) |
| Environnement | `POSTE` |
| Secrets utilisés | aucun |
| Branche | `session/01-format-referentiel` |
| Commit de départ | `31ddd1b` (main) |
| Dernier commit | `c1bb827` |
| PR | #3 |

## État à la fin de la session

Recette n° 1 : **REFUSÉE** — CI rouge (défaut bloquant n° 1).
Recette n° 2 (après correction n° 1) : **VALIDÉE** — tous les critères bloquants passent.

## Recette n° 1

| Champ | Valeur |
| --- | --- |
| PR | #3 |
| Commit recetté | `c1bb827` (dernier commit de la PR) |
| Date | 2026-12-03 |
| Environnement | `POSTE` |
| Agent de recette | Session distincte de celle du développement : oui |
| **Verdict** | `REFUSÉE` |

## Commandes rejouées

```bash
git fetch origin && git checkout session/01-format-referentiel && git pull
# Already on 'session/01-format-referentiel', up to date.

rm -rf node_modules && pnpm install --frozen-lockfile
# 258 packages, done in 13.3s

pnpm --filter @preuve-nis2/referentiel run test
# 1 test file, 6 tests, 0 failures — OK

pnpm referentiel:valider
# Validation réussie : 7 fichier(s) valide(s) — OK

pnpm referentiel:exporter
# XLSX exporté + 3 CSV (objectifs, mesures, correspondances) — OK

gh pr checks 3
# Valider les référentiels et tests : FAIL (5s)
# Cause : pnpm/action-setup@v4 refuse les versions multiples de pnpm
#   - version 9 dans le workflow (.github/workflows/donnees.yml)
#   - packageManager pnpm@9.15.4 dans package.json
```

## Checklist commune

| Point | Résultat | Commentaire |
| --- | --- | --- |
| Dépendances fusionnées | ✅ | 00 et 00b sont `✅ Fusionnée` dans ROADMAP.md |
| Périmètre respecté | ✅ | Seuls les livrables de la session 01 sont touchés |
| CI verte, tests rejoués | ❌ | Tests locaux OK (6/6), mais la CI GitHub Actions est rouge (voir défaut n° 1) |
| Aucun test désactivé | ✅ | Aucun `skip`, `only` ou `todo` dans les tests |
| Aucun secret | ✅ | Recherche manuelle KEY, SECRET, TOKEN, PASSWORD, BEGIN PRIVATE : aucun secret réel trouvé (uniquement mentions documentaires dans Markdown et lockfile) |
| Aucune donnée réelle, aucun document de licence non confirmée | ✅ | Exemple purement fictif, aucune donnée de tiers |
| Éléments « non vérifié » listés | ✅ | La PR indique « Aucun » |
| ROADMAP et README à jour (règle §5) | ✅ | Session 01 à `✅ Fusionnée`, bloc d'état du README mis à jour |
| Rapport de fin de session poussé et conforme | ⚠️ | `rapports/01-format-referentiel.md` présent et conforme au modèle, mais le critère « CI verte » y est déclaré ✅ alors que la CI est rouge |
| Pas de promesse d'avis juridique ou de certification | ✅ | Aucun texte de ce type |
| RLS sur toute nouvelle table (à partir de 11) | sans objet | Pas de base de données dans cette session |

## Checklist spécifique

| # | Critère | Bloquant | Résultat | Preuve |
| --- | --- | --- | --- | --- |
| 1 | Les cinq schémas existent et sont des JSON Schema valides | oui | ✅ | `referentiels/schema/` contient `referentiel.schema.json`, `objectifs.schema.json`, `correspondances.schema.json`, `assujettissement.schema.json`, `modele.schema.json` — tous avec `$schema: draft/2020-12` |
| 2 | `referentiel:valider` passe sur l'exemple et sort en code non nul sur chaque fixture invalide | oui | ✅ | `pnpm referentiel:valider` → 7 fichiers valides ; 6 tests vitest couvrent 5 cas d'échec + 1 cas nominal ; essais négatifs manuels confirmés |
| 3 | Les messages d'erreur indiquent fichier et chemin | oui | ✅ | Chaque `Erreur` contient `fichier` (chemin relatif) et `chemin` (instance path JSON), ex. `objectifs.yaml /objectifs/test-dup:obj-01/mesures/test-dup:obj-01:m-01` |
| 4 | L'export XLSX s'ouvre et contient objectifs, mesures, correspondances | oui | ✅ | Lecture programmatique ExcelJS : 3 feuilles (Objectifs: 5 lignes/6 col, Mesures: 10 lignes/7 col, Correspondances: 5 lignes/6 col) |
| 5 | Le schéma interdit `texte_officiel` quand `mode_texte = resume` | oui | ✅ | Appliqué par le validateur (`verifierModeTexte`), couvert par le test « détecte texte_officiel présent en mode résumé » et la fixture `texte-officiel-resume/` |
| 6 | La convention d'identifiants stables est documentée | oui | ✅ | `referentiels/README.md` § « Convention d'identifiants stables » : format `{referentiel_id}:{type}-{numero}`, règle d'immuabilité |
| 7 | La CI de la PR est verte et exécute bien la validation | oui | ❌ | La CI est rouge : `pnpm/action-setup@v4` refuse la double spécification de version pnpm (workflow `version: 9` vs `packageManager: "pnpm@9.15.4"` dans package.json). Le workflow exécute bien tests + validation, mais ne peut pas démarrer. |
| 8 | `.gitignore` exclut `exports/`, `sources/`, `.env`, `node_modules/` | oui | ✅ | Vérifié : `node_modules/`, `exports/`, `sources/`, `.env`, `.env.local`, `.env.*.local`, `dist/`, `*.tsbuildinfo` |

## Essais négatifs

| Essai | Attendu | Obtenu | Résultat |
| --- | --- | --- | --- |
| Correspondance vers un identifiant inexistant (`test-corr:obj-99:m-99`) | Échec de validation | `Correspondance cible vers une mesure inexistante : « test-corr:obj-99:m-99 »` | ✅ |
| Identifiant de mesure dupliqué entre deux objectifs (`test-dup:obj-01:m-01`) | Échec de validation | `Identifiant dupliqué : « test-dup:obj-01:m-01 » (déjà dans objectifs.yaml)` | ✅ |
| Étiquette `EX` (invalide) | Échec de validation | `enum: must be equal to one of the allowed values ({"allowedValues":["EI","EE","EI+EE"]})` | ✅ |

## Défauts

| # | Gravité | Description | Reproduction | Attendu | Obtenu |
| --- | --- | --- | --- | --- | --- |
| 1 | **bloquant** | La CI est rouge : `pnpm/action-setup@v4` refuse deux spécifications de version pnpm | `gh pr checks 3` ou consulter l'URL du run GitHub Actions | CI verte | Échec à l'étape `pnpm/action-setup@v4` : « Multiple versions of pnpm specified: version 9 in the GitHub Action config with the key "version" / version pnpm@9.15.4 in the package.json with the key "packageManager" » |
| 2 | mineur | Le rapport de développement (`rapports/01-format-referentiel.md`) déclare « CI verte ✅ » alors que la CI est rouge depuis le premier run | Lire le rapport, comparer avec `gh pr checks 3` | Rapport fidèle à l'état constaté | Critère CI marqué ✅ à tort |

## Réserves et suites proposées

- **Correction du défaut 1** : supprimer `version: 9` du workflow `.github/workflows/donnees.yml` pour laisser `pnpm/action-setup@v4` lire la version depuis `packageManager` dans `package.json`, ou inversement.
- **Correction du défaut 2** : mettre à jour le rapport de développement pour refléter l'état réel de la CI.
- Suite proposée (hors périmètre) : ajouter un script `test` à la racine du `package.json` qui relaie vers le workspace (l'appel `pnpm test` depuis la racine échoue actuellement avec « Missing script: test »).

## Conclusion

La recette est **REFUSÉE**. Le code, les schémas, l'outil de validation, l'export et les tests sont fonctionnels et conformes aux critères d'acceptation. Cependant, la CI GitHub Actions est rouge sur le dernier commit à cause d'un conflit de configuration pnpm entre le workflow et le `package.json`. Ce critère est bloquant (checklist spécifique n° 7 et checklist commune « CI verte »). Une session de correction doit résoudre ce conflit puis relancer la CI avant une nouvelle recette.

---

## Recette n° 2

| Champ | Valeur |
| --- | --- |
| PR | #3 |
| Commit recetté | `ea7811f` (dernier commit de code, après correction n° 1) |
| Date | 2026-12-03 |
| Environnement | `POSTE` |
| Agent de recette | Session distincte de celle du développement et de la correction : oui |
| **Verdict** | `VALIDÉE` |

### Commandes rejouées

```bash
git fetch origin && git checkout session/01-format-referentiel && git pull
# Already on 'session/01-format-referentiel', up to date.

rm -rf node_modules && pnpm install --frozen-lockfile
# 258 packages, done in 8.2s

pnpm --filter @preuve-nis2/referentiel run test
# 1 test file, 6 tests, 0 failures — OK

pnpm referentiel:valider
# Validation réussie : 7 fichier(s) valide(s) — OK

pnpm referentiel:exporter
# XLSX exporté + 3 CSV (objectifs, mesures, correspondances) — OK

gh pr checks 3
# Valider les référentiels et tests : pass (13s) — OK
```

### Checklist commune

| Point | Résultat | Commentaire |
| --- | --- | --- |
| Dépendances fusionnées | ✅ | 00 et 00b sont `✅ Fusionnée` dans ROADMAP.md |
| Périmètre respecté | ✅ | La correction ne touche que le workflow CI et le rapport de dev (dans le périmètre) |
| CI verte, tests rejoués | ✅ | CI verte sur `ea7811f` (run 47153032027, 13s). Tests locaux : 6/6 |
| Aucun test désactivé | ✅ | Aucun `skip`, `only` ou `todo` |
| Aucun secret | ✅ | Recherche manuelle KEY, SECRET, TOKEN, PASSWORD, BEGIN PRIVATE sur `*.{ts,js,yaml,yml,md}` : uniquement mentions documentaires |
| Aucune donnée réelle, aucun document de licence non confirmée | ✅ | Exemple purement fictif |
| Éléments « non vérifié » listés | ✅ | La PR indique « Aucun » |
| ROADMAP et README à jour (règle §5) | ✅ | Session 01 à `✅ Fusionnée` (#3), bloc d'état du README à jour |
| Rapport de fin de session poussé et conforme | ✅ | `rapports/01-format-referentiel.md` présent, conforme au modèle, critère CI corrigé à ❌ avec renvoi vers la correction n° 1 |
| Pas de promesse d'avis juridique ou de certification | ✅ | Aucun texte de ce type |
| RLS sur toute nouvelle table (à partir de 11) | sans objet | Pas de base de données |

### Checklist spécifique

| # | Critère | Bloquant | Résultat | Preuve |
| --- | --- | --- | --- | --- |
| 1 | Les cinq schémas existent et sont des JSON Schema valides | oui | ✅ | 5 fichiers dans `referentiels/schema/`, tous `$schema: draft/2020-12`, `additionalProperties: false` |
| 2 | `referentiel:valider` passe sur l'exemple et sort en code non nul sur chaque fixture invalide | oui | ✅ | Validation : 7 fichiers valides ; 6 tests vitest (5 cas d'erreur + 1 nominal) ; essais négatifs manuels confirmés |
| 3 | Les messages d'erreur indiquent fichier et chemin | oui | ✅ | Ex. `objectifs.yaml /objectifs/test-dup:obj-01/mesures/test-dup:obj-01:m-01 - Identifiant dupliqué…` |
| 4 | L'export XLSX s'ouvre et contient objectifs, mesures, correspondances | oui | ✅ | Lecture programmatique ExcelJS : 3 feuilles (Objectifs: 5 lignes/6 col, Mesures: 10 lignes/7 col, Correspondances: 5 lignes/6 col) |
| 5 | Le schéma interdit `texte_officiel` quand `mode_texte = resume` | oui | ✅ | Validateur `verifierModeTexte`, test et fixture `texte-officiel-resume/` |
| 6 | La convention d'identifiants stables est documentée | oui | ✅ | `referentiels/README.md` § « Convention d'identifiants stables » |
| 7 | La CI de la PR est verte et exécute bien la validation | oui | ✅ | `gh pr checks 3` : pass (13s). Le workflow exécute tests + validation. |
| 8 | `.gitignore` exclut `exports/`, `sources/`, `.env`, `node_modules/` | oui | ✅ | Confirmé : `node_modules/`, `exports/`, `sources/`, `.env`, `.env.local`, `.env.*.local`, `dist/`, `*.tsbuildinfo` |

### Essais négatifs

| Essai | Attendu | Obtenu | Résultat |
| --- | --- | --- | --- |
| Correspondance vers un identifiant inexistant (`test-corr:obj-99:m-99`) | Échec | `Correspondance cible vers une mesure inexistante : « test-corr:obj-99:m-99 »` | ✅ |
| Identifiant de mesure dupliqué (`test-dup:obj-01:m-01`) | Échec | `Identifiant dupliqué : « test-dup:obj-01:m-01 » (déjà dans objectifs.yaml)` | ✅ |
| Étiquette `EX` (invalide) | Échec | `enum: must be equal to one of the allowed values ({"allowedValues":["EI","EE","EI+EE"]})` | ✅ |

### Vérification des défauts de la recette n° 1

| # défaut | Corrigé | Vérification |
| --- | --- | --- |
| 1 (bloquant) | ✅ | `version: 9` supprimé du workflow ; CI verte sur `ea7811f` |
| 2 (mineur) | ✅ | Rapport de dev mis à jour : critère CI à ❌ avec note vers correction n° 1 |

### Défauts

Aucun.

### Réserves et suites proposées

- Suite proposée (hors périmètre, reprise de la recette n° 1) : ajouter un script `test` à la racine du `package.json` pour que `pnpm test` fonctionne depuis la racine du dépôt.

### Conclusion

La recette est **VALIDÉE**. Tous les critères bloquants (checklist commune et spécifique) passent. Les deux défauts de la recette n° 1 ont été corrigés. La CI est verte, les tests passent (6/6), la validation et l'export fonctionnent, les essais négatifs échouent comme attendu. La PR est fusionnable.
