# Recette de la session 16 — Migration entre versions du référentiel

| Champ | Valeur |
| --- | --- |
| Session recettée | `sessions/16-migration-version.md` |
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
| 1 | Tests verts, chaque cas de correspondance couvert | oui |
| 2 | Migration manuelle 2.5 → 2.5-test : vérifier 5 mesures, une par cas, contre la correspondance YAML | oui |
| 3 | Ancien plan en lecture seule (essai d'écriture par l'API) | oui |
| 4 | Simuler une erreur au milieu (ex. contrainte violée) : aucune trace partielle | oui |
| 5 | Journal de migration complet | oui |
| 6 | Seuls `client_admin` et `mssp_admin` peuvent confirmer | oui |
