# Recette de la session 11 — Multi-tenant RLS et journal d'audit

| Champ | Valeur |
| --- | --- |
| Session recettée | `sessions/11-multi-tenant-rls.md` |
| Environnement | `CLOUD` (Docker requis) |
| Secrets | aucun |

Tu es l'agent de recette. Tu ne modifies pas le code. Rapport selon `templates/rapport-recette.md`, en commentaire de la PR.

## Préparation

```bash
git fetch origin <branche> && git checkout FETCH_HEAD
cp .env.example .env && pnpm install --frozen-lockfile && pnpm infra:up && pnpm db:migrate && pnpm test
```

## Checklist spécifique

| # | Vérification | Bloquant |
| --- | --- | --- |
| 1 | Tests d'isolation verts | oui |
| 2 | En `psql` avec le rôle applicatif : `SELECT` sans `app.tenant_id` → 0 ligne ; avec le tenant A → seulement A | oui |
| 3 | Le rôle applicatif n'est propriétaire d'aucune table et n'a pas `BYPASSRLS` (`\du`, `\dt+`) | oui |
| 4 | `UPDATE journal_audit` et `DELETE FROM journal_audit` échouent | oui |
| 5 | Altérer une ligne d'audit avec le propriétaire : `pnpm audit:verifier` le détecte | oui |
| 6 | Créer localement une table avec `tenant_id` sans RLS : le test garde-fou échoue (ne pas commiter) | oui |

## Essais négatifs

- Tenter `SET app.tenant_id` sur une autre valeur au milieu d'une transaction `withTenant` depuis le code applicatif : documenter le comportement.
- Injection via un identifiant de tenant mal formé : rejet.
