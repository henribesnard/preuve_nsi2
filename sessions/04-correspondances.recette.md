# Recette de la session 04 — Correspondances entre référentiels

| Champ | Valeur |
| --- | --- |
| Session recettée | `sessions/04-correspondances.md` |
| Environnement | `CLOUD` |
| Secrets | aucun |

Tu es l'agent de recette. Tu ne modifies pas les données. Rapport poussé dans `rapports/04-correspondances.recette.md` (seul fichier que tu peux modifier), verdict en commentaire de la PR.

## Préparation

```bash
git fetch origin && git checkout <branche> && git pull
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

## Démarrage et fin de session

- **Démarrage** : `git checkout main && git pull origin main`, lire les passes précédentes de la session dans le « Journal des passes » de `ROADMAP.md`, puis y ajouter sur `main` ta ligne « Recette n° X », résultat « en cours » (`docs/PROCESSUS.md` §5). Ensuite `git fetch origin && git checkout <branche-de-la-PR> && git pull`.
- **Rapport** : écrire **`rapports/04-correspondances.recette.md`** d'après `rapports/MODELE.md`, avec les tableaux de `templates/rapport-recette.md` (une nouvelle recette ajoute une section « Recette n° X »). **Pousser ce seul fichier** sur la branche de la PR, puis publier le verdict en commentaire de la PR (`docs/PROCESSUS.md` §4).
- **Validée** (`VALIDÉE` ou `VALIDÉE AVEC RÉSERVES`) : **fusionner la PR toi-même** (squash, CI verte, sans conflit ; `docs/PROCESSUS.md` §7), puis sur `main` : ligne de la session à `✅ Fusionnée`, ligne de journal complétée + ligne « Fusion », sessions débloquées, bloc d'état du `README.md`.
- **Refusée** : sur `main`, ligne de la session à `🔴 À corriger`, ligne de journal complétée avec les défauts bloquants en une phrase.
