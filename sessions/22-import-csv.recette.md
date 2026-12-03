# Recette de la session 22 — Import CSV / XLSX tolérant

| Champ | Valeur |
| --- | --- |
| Session recettée | `sessions/22-import-csv.md` |
| Environnement | `CLOUD` (Docker requis) |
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
| 1 | Tests verts | oui |
| 2 | Importer les deux inventaires fictifs par l'interface : résultats conformes à `DEFAUTS.md` | oui |
| 3 | Fabriquer 3 fichiers pièges (colonnes en double, encodage mixte, 10 000 lignes) : comportement maîtrisé | oui |
| 4 | Réimport sans doublon | oui |
| 5 | Données personnelles ignorées par défaut | oui |
| 6 | Injection CSV neutralisée dans les rapports exportés | oui |
| 7 | Import scanner → preuve dans le coffre avec empreinte | oui |
