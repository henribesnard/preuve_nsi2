# Recette de la session 18 — Coffre : rattachement, interface et relances

| Champ | Valeur |
| --- | --- |
| Session recettée | `sessions/18-coffre-relances.md` |
| Environnement | `CLOUD` (Docker requis ; Mailpit pour les courriels) |
| Secrets | aucun |

Tu es l'agent de recette. Tu ne modifies pas le code. Rapport selon `templates/rapport-recette.md`, en commentaire de la PR.

## Préparation

Partir d'un clone propre de la branche de la PR, dans l'environnement indiqué ci-dessus :

```bash
git fetch origin <branche> && git checkout FETCH_HEAD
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
