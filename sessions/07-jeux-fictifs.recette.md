# Recette de la session 07 — Jeux de données fictifs

| Champ | Valeur |
| --- | --- |
| Session recettée | `sessions/07-jeux-fictifs.md` |
| Environnement | `CLOUD` |
| Secrets | aucun |

Tu es l'agent de recette. Tu ne modifies pas les données. Rapport poussé dans `rapports/07-jeux-fictifs.recette.md` (seul fichier que tu peux modifier), verdict en commentaire de la PR.

## Préparation

```bash
git fetch origin && git checkout <branche> && git pull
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

## Démarrage et fin de session

- **Démarrage** : `git fetch origin && git checkout <branche-de-la-PR> && git pull` (poste, VPS ou cloud).
- **Fin** : écrire le rapport **`rapports/07-jeux-fictifs.recette.md`** d'après `rapports/MODELE.md`, avec les tableaux de `templates/rapport-recette.md` (une nouvelle recette ajoute une section « Recette n° X »). **Pousser ce seul fichier** sur la branche de la PR, puis publier le verdict en commentaire de la PR (`docs/PROCESSUS.md` §4).
