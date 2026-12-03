# Session NN — Titre

| Champ | Valeur |
| --- | --- |
| Phase | 0 — Contenu préalable / 1 — MVP |
| Dépend de | NN, Hxx |
| Environnement | `CLOUD` (voir `docs/ENVIRONNEMENTS.md`) |
| Secrets | aucun / noms de variables |
| Branche | `session/NN-nom` |
| Recette | `sessions/NN-nom.recette.md` |

## Objectif

Une ou deux phrases : ce qui existe après la session et n'existait pas avant.

## Entrées

Fichiers du dépôt, sections de l'étude, sources externes à lire.

## Livrables

Liste des fichiers ou fonctionnalités produits.

## Hors périmètre

Ce que la session ne fait pas (et quelle session le fera).

## Critères d'acceptation

Vérifiables par un tiers, chacun avec une commande ou une observation précise.

- [ ] ...

## Points d'attention

Pièges connus, règles transverses particulièrement exposées.

## Démarrage et fin de session

- **Démarrage** : sur le poste ou le VPS, `git checkout main && git pull origin main`, puis `git checkout -b session/NN-nom`.
- **Fin** : écrire le rapport **`rapports/NN-nom.md`** d'après `rapports/MODELE.md` et le pousser sur la branche de la session, même si la session est bloquée (`docs/PROCESSUS.md` §3).
