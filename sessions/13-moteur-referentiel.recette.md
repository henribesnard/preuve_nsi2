# Recette de la session 13 — Moteur de référentiel versionné

| Champ | Valeur |
| --- | --- |
| Session recettée | `sessions/13-moteur-referentiel.md` |
| Environnement | `CLOUD` (Docker requis) |
| Secrets | aucun |

Tu es l'agent de recette. Tu ne modifies pas le code. Rapport selon `templates/rapport-recette.md`, en commentaire de la PR.

## Préparation

```bash
git fetch origin <branche> && git checkout FETCH_HEAD
cp .env.example .env && pnpm install --frozen-lockfile && pnpm infra:up && pnpm db:migrate && pnpm db:seed && pnpm test
```

## Checklist spécifique

| # | Vérification | Bloquant |
| --- | --- | --- |
| 1 | Comptes en base (objectifs, mesures, correspondances) = comptes des YAML | oui |
| 2 | Double import idempotent | oui |
| 3 | Modification d'une version publiée refusée | oui |
| 4 | Import par l'écran d'administration sans redémarrage | oui |
| 5 | Paquet invalide (schéma cassé) : refus avec rapport lisible, rien d'importé (transaction) | oui |
| 6 | Rôle applicatif sans droit d'écriture sur les tables de référentiel | oui |
| 7 | Seul `plateforme_admin` accède à l'import | oui |
