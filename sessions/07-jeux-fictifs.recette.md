# Recette de la session 07 — Jeux de données fictifs

| Champ | Valeur |
| --- | --- |
| Session recettée | `sessions/07-jeux-fictifs.md` |
| Environnement | `CLOUD` |
| Secrets | aucun |

Tu es l'agent de recette. Tu ne modifies pas les données. Rapport selon `templates/rapport-recette.md`, en commentaire de la PR.

## Préparation

```bash
git fetch origin <branche> && git checkout FETCH_HEAD
pnpm install --frozen-lockfile && pnpm referentiel:valider && pnpm test
```

## Checklist spécifique

| # | Vérification | Bloquant |
| --- | --- | --- |
| 1 | Recherche de noms, domaines, IP, SIREN réels : aucun (vérifier les SIREN sur l'annuaire public si accessible, sinon vérifier qu'ils suivent la convention documentée) | oui |
| 2 | Les CSV s'ouvrent ; chaque défaut de `DEFAUTS.md` est bien présent dans le fichier | oui |
| 3 | 3 réponses Graph et 2 réponses GLPI comparées à la documentation officielle de l'API : même forme | oui |
| 4 | Les preuves factices portent la mention « FICTIF » | oui |
| 5 | Le README explique l'usage de chaque fichier | non |
