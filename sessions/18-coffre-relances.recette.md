# Recette de la session 18 — Coffre : rattachement, interface et relances

| Champ | Valeur |
| --- | --- |
| Session recettée | `sessions/18-coffre-relances.md` |
| Environnement | `CLOUD` (Docker requis ; Mailpit pour les courriels) |
| Secrets | aucun |

Tu es l'agent de recette. Tu ne modifies pas le code. Rapport poussé dans `rapports/18-coffre-relances.recette.md` (seul fichier que tu peux modifier), verdict en commentaire de la PR.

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
| 1 | Tests unitaires et bout en bout verts | oui |
| 2 | Parcours manuel : ajout, rattachement multiple, téléchargement, archivage | oui |
| 3 | Relances : lancer le job deux fois de suite, aucun doublon dans Mailpit | oui |
| 4 | Le courriel ne contient pas le contenu de la preuve, seulement un lien vers l'application | oui |
| 5 | Vue « conformes sans preuve » exacte sur un jeu préparé | oui |
| 6 | Un utilisateur d'un autre client ne peut pas rattacher une preuve qui ne lui appartient pas (essai API) | oui |

## Démarrage et fin de session

- **Démarrage** : `git checkout main && git pull origin main`, lire les passes précédentes de la session dans le « Journal des passes » de `ROADMAP.md`, puis y ajouter sur `main` ta ligne « Recette n° X », résultat « en cours » (`docs/PROCESSUS.md` §5). Ensuite `git fetch origin && git checkout <branche-de-la-PR> && git pull`.
- **Rapport** : écrire **`rapports/18-coffre-relances.recette.md`** d'après `rapports/MODELE.md`, avec les tableaux de `templates/rapport-recette.md` (une nouvelle recette ajoute une section « Recette n° X »). **Pousser ce seul fichier** sur la branche de la PR, puis publier le verdict en commentaire de la PR (`docs/PROCESSUS.md` §4).
- **Validée** (`VALIDÉE` ou `VALIDÉE AVEC RÉSERVES`) : **fusionner la PR toi-même** (squash, CI verte, sans conflit ; `docs/PROCESSUS.md` §7), puis sur `main` : ligne de la session à `✅ Fusionnée`, ligne de journal complétée + ligne « Fusion », sessions débloquées, bloc d'état du `README.md`.
- **Refusée** : sur `main`, ligne de la session à `🔴 À corriger`, ligne de journal complétée avec les défauts bloquants en une phrase.
