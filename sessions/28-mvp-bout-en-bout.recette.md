# Recette de la session 28 — Parcours bout en bout et version MVP

| Champ | Valeur |
| --- | --- |
| Session recettée | `sessions/28-mvp-bout-en-bout.md` |
| Environnement | `CLOUD` pour les tests et la documentation, puis `VPS` pour le déploiement de la version |
| Secrets | aucun en `CLOUD` ; ceux de la session 26 sur le VPS |

Tu es l'agent de recette. Tu ne modifies pas le code. Rapport poussé dans `rapports/28-mvp-bout-en-bout.recette.md` (seul fichier que tu peux modifier), verdict en commentaire de la PR. C'est la recette de sortie du MVP : être exigeant.

## Préparation

Partir d'un clone propre de la branche de la PR, dans l'environnement indiqué ci-dessus :

```bash
git fetch origin && git checkout <branche> && git pull
cp .env.example .env    # valeurs factices de dev ; secrets éventuels fournis par l'environnement
pnpm install --frozen-lockfile && pnpm infra:up && pnpm db:migrate && pnpm db:seed && pnpm dev:utilisateurs
pnpm lint && pnpm typecheck && pnpm test && pnpm test:e2e
```

Puis rejouer les commandes de la section « Comment vérifier » de la PR.

## Checklist spécifique

| # | Vérification | Bloquant |
| --- | --- | --- |
| 1 | Test bout en bout vert en CI | oui |
| 2 | **Suivre uniquement les guides** de `docs/guide/` pour réaliser le parcours complet sur le VPS, sans lire le code | oui |
| 3 | Chaque module MVP de l'étude est démontré : assujettissement, plan versionné, coffre, incidents, rapport, console MSSP, import CSV, Entra ID, GLPI | oui |
| 4 | Recetter de nouveau les points de sécurité critiques : isolation entre deux MSSP, MFA, preuves non supprimables | oui |
| 5 | Mentions légales présentes partout où l'étude les exige | oui |
| 6 | `CHANGELOG` et note de version honnêtes sur les limites | oui |
| 7 | `ROADMAP.md` : phase 1 close, porte H09 affichée comme prochaine étape | oui |

## Démarrage et fin de session

- **Démarrage** : `git checkout main && git pull origin main`, lire les passes précédentes de la session dans le « Journal des passes » de `ROADMAP.md`, puis y ajouter sur `main` ta ligne « Recette n° X », résultat « en cours » (`docs/PROCESSUS.md` §5). Ensuite `git fetch origin && git checkout <branche-de-la-PR> && git pull`.
- **Rapport** : écrire **`rapports/28-mvp-bout-en-bout.recette.md`** d'après `rapports/MODELE.md`, avec les tableaux de `templates/rapport-recette.md` (une nouvelle recette ajoute une section « Recette n° X »). **Pousser ce seul fichier** sur la branche de la PR, puis publier le verdict en commentaire de la PR (`docs/PROCESSUS.md` §4).
- **Validée** (`VALIDÉE` ou `VALIDÉE AVEC RÉSERVES`) : **fusionner la PR toi-même** (squash, CI verte, sans conflit ; `docs/PROCESSUS.md` §7), puis sur `main` : ligne de la session à `✅ Fusionnée`, ligne de journal complétée + ligne « Fusion », sessions débloquées, bloc d'état du `README.md`.
- **Refusée** : sur `main`, ligne de la session à `🔴 À corriger`, ligne de journal complétée avec les défauts bloquants en une phrase.
