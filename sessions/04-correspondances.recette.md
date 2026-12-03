# Recette de la session 04 — Correspondances entre référentiels

| Champ | Valeur |
| --- | --- |
| Session recettée | `sessions/04-correspondances.md` |
| Environnement | `CLOUD` |
| Secrets | aucun |

Tu es l'agent de recette. Tu ne modifies pas les données. Rapport selon `templates/rapport-recette.md`, en commentaire de la PR.

## Préparation

```bash
git fetch origin <branche> && git checkout FETCH_HEAD
pnpm install --frozen-lockfile && pnpm referentiel:valider
```

## Checklist spécifique

| # | Vérification | Bloquant |
| --- | --- | --- |
| 1 | Validation verte, toutes références résolues | oui |
| 2 | Recalculer le taux de couverture : identique à `NOTES.md` | oui |
| 3 | 15 liens tirés au hasard : type et justification plausibles au vu des résumés des deux côtés | oui |
| 4 | La variante de test couvre renommage, fusion, scission, ajout, suppression, et est marquée fictive | oui |
| 5 | Les liens incertains sont listés pour H04 | non |
