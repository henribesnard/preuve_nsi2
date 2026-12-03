# Recette de la session 11 — Multi-tenant RLS et journal d'audit

| Champ | Valeur |
| --- | --- |
| Session recettée | `sessions/11-multi-tenant-rls.md` |
| Environnement | `CLOUD` (Docker requis) |
| Secrets | aucun |

Tu es l'agent de recette. Tu ne modifies pas le code. Rapport poussé dans `rapports/11-multi-tenant-rls.recette.md` (seul fichier que tu peux modifier), verdict en commentaire de la PR.

## Préparation

```bash
git fetch origin && git checkout <branche> && git pull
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

## Démarrage et fin de session

- **Démarrage** : `git checkout main && git pull origin main`, lire les passes précédentes de la session dans le « Journal des passes » de `ROADMAP.md`, puis y ajouter sur `main` ta ligne « Recette n° X », résultat « en cours » (`docs/PROCESSUS.md` §5). Ensuite `git fetch origin && git checkout <branche-de-la-PR> && git pull`.
- **Rapport** : écrire **`rapports/11-multi-tenant-rls.recette.md`** d'après `rapports/MODELE.md`, avec les tableaux de `templates/rapport-recette.md` (une nouvelle recette ajoute une section « Recette n° X »). **Pousser ce seul fichier** sur la branche de la PR, puis publier le verdict en commentaire de la PR (`docs/PROCESSUS.md` §4).
- **Validée** (`VALIDÉE` ou `VALIDÉE AVEC RÉSERVES`) : **fusionner la PR toi-même** (squash, CI verte, sans conflit ; `docs/PROCESSUS.md` §7), puis sur `main` : ligne de la session à `✅ Fusionnée`, ligne de journal complétée + ligne « Fusion », sessions débloquées, bloc d'état du `README.md`.
- **Refusée** : sur `main`, ligne de la session à `🔴 À corriger`, ligne de journal complétée avec les défauts bloquants en une phrase.
