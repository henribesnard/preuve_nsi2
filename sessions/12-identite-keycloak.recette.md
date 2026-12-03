# Recette de la session 12 — Identité Keycloak, MFA et rôles

| Champ | Valeur |
| --- | --- |
| Session recettée | `sessions/12-identite-keycloak.md` |
| Environnement | `CLOUD` (Docker requis) |
| Secrets | aucun |

Tu es l'agent de recette. Tu ne modifies pas le code. Rapport selon `templates/rapport-recette.md`, en commentaire de la PR.

## Préparation

```bash
git fetch origin <branche> && git checkout FETCH_HEAD
docker compose -f infra/docker-compose.dev.yml down -v || true
cp .env.example .env && pnpm install --frozen-lockfile && pnpm infra:up && pnpm db:migrate && pnpm dev:utilisateurs && pnpm test && pnpm test:e2e
```

## Checklist spécifique

| # | Vérification | Bloquant |
| --- | --- | --- |
| 1 | MFA imposée à tous les rôles (inspecter le royaume exporté et tester un compte neuf) | oui |
| 2 | Matrice `docs/ROLES.md` respectée : tester au moins une route autorisée et une refusée par rôle | oui |
| 3 | Auditeur : aucune écriture possible (API et interface) | oui |
| 4 | Aucune route métier accessible sans session (lister les routes et appeler chacune sans cookie) | oui |
| 5 | Contexte tenant tiré de la session uniquement (essayer d'injecter un `tenant_id` dans le corps ou l'URL) | oui |
| 6 | Refus journalisés dans `journal_audit` | oui |
| 7 | Aucun secret réel ; fédération externe désactivée | oui |
