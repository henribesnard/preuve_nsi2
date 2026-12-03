# Recette de la session 10 — Socle technique

| Champ | Valeur |
| --- | --- |
| Session recettée | `sessions/10-socle-technique.md` |
| Environnement | `CLOUD` (Docker requis) |
| Secrets | aucun |

Tu es l'agent de recette. Tu ne modifies pas le code. Rapport selon `templates/rapport-recette.md`, en commentaire de la PR.

## Préparation

```bash
git fetch origin <branche> && git checkout FETCH_HEAD
docker compose -f infra/docker-compose.dev.yml down -v || true
cp .env.example .env
pnpm install --frozen-lockfile && pnpm infra:up && pnpm db:migrate && pnpm lint && pnpm typecheck && pnpm test && pnpm build
```

## Checklist spécifique

| # | Vérification | Bloquant |
| --- | --- | --- |
| 1 | La séquence ci-dessus passe sans intervention manuelle | oui |
| 2 | `/api/sante` : 200 infra démarrée ; 503 après `docker stop` de Postgres | oui |
| 3 | Le worker traite le job de démonstration (test d'intégration) | oui |
| 4 | La CI exécute lint, typage, tests, build | oui |
| 5 | ADR présents avec versions et date | oui |
| 6 | `docs/DEVELOPPEMENT.md` suffit à un nouvel arrivant (le suivre à la lettre) | oui |
| 7 | TypeScript en mode strict dans tous les paquets | oui |
