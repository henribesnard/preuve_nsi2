# Recette de la session 14 — Module « Suis-je concerné ? »

| Champ | Valeur |
| --- | --- |
| Session recettée | `sessions/14-assujettissement.md` |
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
| 1 | Tous les cas-tests passent | oui |
| 2 | Dérouler à la main 3 parcours (EI, EE, non concerné) et 1 cas « à approfondir » : critères cités corrects | oui |
| 3 | Mentions obligatoires sur résultat et export ; aucun vocabulaire d'avis personnalisé (« vous devez », « vous êtes tenu ») | oui |
| 4 | Historique conservé après réévaluation, avec la version de l'arbre | oui |
| 5 | Isolation : un client ne voit pas l'évaluation d'un autre client du même MSSP | oui |
| 6 | Export CSV ouvrable, champs conformes à `preenregistrement.yaml` | oui |
