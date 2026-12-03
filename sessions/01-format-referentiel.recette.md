# Recette de la session 01 — Format du référentiel en données

| Champ | Valeur |
| --- | --- |
| Session recettée | `sessions/01-format-referentiel.md` |
| Environnement | `CLOUD` |
| Secrets | aucun |

Tu es l'agent de recette. Tu n'as pas développé cette session. Tu ne modifies pas le code. Rapport poussé dans `rapports/01-format-referentiel.recette.md` (seul fichier que tu peux modifier), verdict en commentaire de la PR.

## Préparation

```bash
git fetch origin && git checkout <branche> && git pull
rm -rf node_modules && pnpm install --frozen-lockfile
pnpm test && pnpm referentiel:valider && pnpm referentiel:exporter
```

## Checklist spécifique

| # | Vérification | Bloquant |
| --- | --- | --- |
| 1 | Les cinq schémas existent et sont des JSON Schema valides | oui |
| 2 | `referentiel:valider` passe sur l'exemple et sort en code non nul sur chaque fixture invalide | oui |
| 3 | Les messages d'erreur indiquent fichier et chemin | oui |
| 4 | L'export XLSX s'ouvre (vérifier par lecture programmatique) et contient objectifs, mesures, correspondances | oui |
| 5 | Le schéma interdit `texte_officiel` quand `mode_texte = resume` | oui |
| 6 | La convention d'identifiants stables est documentée | oui |
| 7 | La CI de la PR est verte et exécute bien la validation | oui |
| 8 | `.gitignore` exclut `exports/`, `sources/`, `.env`, `node_modules/` | oui |

## Essais négatifs

- Copier l'exemple, introduire une correspondance vers un identifiant inexistant : la validation doit échouer.
- Dupliquer un identifiant de mesure entre deux objectifs : échec attendu.
- Mettre une étiquette `EX` : échec attendu.

## Démarrage et fin de session

- **Démarrage** : `git checkout main && git pull origin main`, lire les passes précédentes de la session dans le « Journal des passes » de `ROADMAP.md`, puis y ajouter sur `main` ta ligne « Recette n° X », résultat « en cours » (`docs/PROCESSUS.md` §5). Ensuite `git fetch origin && git checkout <branche-de-la-PR> && git pull`.
- **Rapport** : écrire **`rapports/01-format-referentiel.recette.md`** d'après `rapports/MODELE.md`, avec les tableaux de `templates/rapport-recette.md` (une nouvelle recette ajoute une section « Recette n° X »). **Pousser ce seul fichier** sur la branche de la PR, puis publier le verdict en commentaire de la PR (`docs/PROCESSUS.md` §4).
- **Validée** (`VALIDÉE` ou `VALIDÉE AVEC RÉSERVES`) : **fusionner la PR toi-même** (squash, CI verte, sans conflit ; `docs/PROCESSUS.md` §7), puis sur `main` : ligne de la session à `✅ Fusionnée`, ligne de journal complétée + ligne « Fusion », sessions débloquées, bloc d'état du `README.md`.
- **Refusée** : sur `main`, ligne de la session à `🔴 À corriger`, ligne de journal complétée avec les défauts bloquants en une phrase.
