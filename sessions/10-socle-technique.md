# Session 10 — Socle technique

| Champ | Valeur |
| --- | --- |
| Phase | 1 — MVP |
| Dépend de | H05 (porte G0), 01 |
| Environnement | `CLOUD` (Docker requis) |
| Secrets | aucun |
| Branche | `session/10-socle-technique` |
| Recette | `sessions/10-socle-technique.recette.md` |

## Objectif

Mettre en place le squelette applicatif, l'infrastructure locale et la CI sur lesquels toutes les sessions suivantes s'appuient, conformément à `docs/ARCHITECTURE.md`.

## Entrées

- `docs/ARCHITECTURE.md`, étude § « Architecture technique ».
- Espace de travail pnpm existant (session 01).

## Livrables

1. Espace de travail pnpm : `apps/web` (Next.js App Router, TypeScript strict), `apps/worker` (Node TypeScript, pg-boss), `packages/db` (Drizzle, migrations), `packages/domaine` (vide, testé), `packages/config` (tsconfig, ESLint, Prettier partagés).
2. `infra/docker-compose.dev.yml` : PostgreSQL, MinIO, Keycloak (mode dev), Mailpit ; ports et volumes documentés ; `pnpm infra:up` / `pnpm infra:down`.
3. `.env.example` avec toutes les variables et des valeurs factices de dev local ; `docs/ENVIRONNEMENTS.md` complété.
4. Page d'accueil minimale et `GET /api/sante` qui vérifie la connexion à Postgres et à MinIO.
5. Worker qui démarre, se connecte à pg-boss et traite un job de démonstration (test).
6. Vitest (unitaires + intégration sur Postgres réel du compose), Playwright (un test qui charge l'accueil).
7. CI `.github/workflows/ci.yml` : install figée, lint, typage, tests (services Postgres et MinIO), build ; la CI données de la session 01 reste active.
8. ADR dans `docs/adr/` : 0001 monorepo pnpm, 0002 Drizzle, 0003 pg-boss, 0004 PDF par Chromium headless ; versions retenues et date de vérification.
9. `docs/DEVELOPPEMENT.md` : démarrer en local en 5 commandes.

## Hors périmètre

Schéma métier et RLS (11), authentification (12).

## Critères d'acceptation

- [ ] Depuis un clone propre : `pnpm install --frozen-lockfile && pnpm infra:up && pnpm db:migrate && pnpm test && pnpm build` passe.
- [ ] `GET /api/sante` renvoie 200 quand l'infra tourne et 503 si Postgres est arrêté.
- [ ] CI verte sur la PR.
- [ ] Versions épinglées, vérifiées comme dernières stables à la date de la session (consignées dans les ADR).
- [ ] Aucune valeur sensible dans `.env.example` (valeurs manifestement factices).

## Démarrage et fin de session

- **Démarrage** : `git checkout main && git pull origin main`, lire les passes précédentes de la session dans le « Journal des passes » de `ROADMAP.md`, puis y ouvrir ta passe sur `main` (ligne de la session à `🔵 En cours`, ligne de journal résultat « en cours » ; `docs/PROCESSUS.md` §5). Ensuite `git checkout -b session/10-socle-technique` (ou, pour une correction, `git checkout session/10-socle-technique && git pull`).
- **Pendant** : la PR ne modifie ni `ROADMAP.md` ni le bloc d'état du `README.md`.
- **Fin** : écrire le rapport **`rapports/10-socle-technique.md`** d'après `rapports/MODELE.md` et le pousser sur la branche, même si la session est bloquée (une correction ajoute une section « Correction n° X »). Puis sur `main` : ligne de la session à `🟡 En recette` (ou `⏸ Bloquée`) avec le numéro de PR, ligne de journal complétée (`docs/PROCESSUS.md` §3). Ne jamais fusionner.
