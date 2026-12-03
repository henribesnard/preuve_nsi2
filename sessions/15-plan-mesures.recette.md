# Recette de la session 15 — Plan de mesures ReCyF

| Champ | Valeur |
| --- | --- |
| Session recettée | `sessions/15-plan-mesures.md` |
| Environnement | `CLOUD` (Docker requis) |
| Secrets | aucun |

Tu es l'agent de recette. Tu ne modifies pas le code. Rapport selon `templates/rapport-recette.md`, en commentaire de la PR.

## Préparation

```bash
git fetch origin <branche> && git checkout FETCH_HEAD
cp .env.example .env && pnpm install --frozen-lockfile && pnpm infra:up && pnpm db:migrate && pnpm db:seed && pnpm dev:utilisateurs && pnpm test && pnpm test:e2e
```

## Checklist spécifique

| # | Vérification | Bloquant |
| --- | --- | --- |
| 1 | Nombre de mesures d'un plan EI et d'un plan EE = comptage direct dans les YAML | oui |
| 2 | Justification obligatoire pour `non_applicable` (essai par l'API brute) | oui |
| 3 | Avancement : recalcul à la main sur un objectif | oui |
| 4 | Historique et journal d'audit alimentés à chaque modification | oui |
| 5 | Refus de plan sans assujettissement ; plan volontaire marqué | oui |
| 6 | Isolation entre clients d'un même MSSP | oui |
