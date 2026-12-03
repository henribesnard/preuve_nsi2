# Recette de la session 12 — Identité Keycloak, MFA et rôles

| Champ | Valeur |
| --- | --- |
| Session recettée | `sessions/12-identite-keycloak.md` |
| Environnement | `CLOUD` (Docker requis) |
| Secrets | aucun |

Tu es l'agent de recette. Tu ne modifies pas le code. Rapport poussé dans `rapports/12-identite-keycloak.recette.md` (seul fichier que tu peux modifier), verdict en commentaire de la PR.

## Préparation

```bash
git fetch origin && git checkout <branche> && git pull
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

## Démarrage et fin de session

- **Démarrage** : `git checkout main && git pull origin main`, lire les passes précédentes de la session dans le « Journal des passes » de `ROADMAP.md`, puis y ajouter sur `main` ta ligne « Recette n° X », résultat « en cours » (`docs/PROCESSUS.md` §5). Ensuite `git fetch origin && git checkout <branche-de-la-PR> && git pull`.
- **Rapport** : écrire **`rapports/12-identite-keycloak.recette.md`** d'après `rapports/MODELE.md`, avec les tableaux de `templates/rapport-recette.md` (une nouvelle recette ajoute une section « Recette n° X »). **Pousser ce seul fichier** sur la branche de la PR, puis publier le verdict en commentaire de la PR (`docs/PROCESSUS.md` §4).
- **Validée** (`VALIDÉE` ou `VALIDÉE AVEC RÉSERVES`) : **fusionner la PR toi-même** (squash, CI verte, sans conflit ; `docs/PROCESSUS.md` §7), puis sur `main` : ligne de la session à `✅ Fusionnée`, ligne de journal complétée + ligne « Fusion », sessions débloquées, bloc d'état du `README.md`.
- **Refusée** : sur `main`, ligne de la session à `🔴 À corriger`, ligne de journal complétée avec les défauts bloquants en une phrase.
