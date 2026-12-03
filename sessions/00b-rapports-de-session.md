# Session 00b — Rapports de fin de session et démarrage sur poste

| Champ | Valeur |
| --- | --- |
| Phase | 0 — Préparation |
| Dépend de | 00 |
| Environnement | `CLOUD` |
| Secrets | aucun |
| Branche | `claude/project-thread-ioboek` (imposée par l'environnement) |
| Recette | `sessions/00b-rapports-de-session.recette.md` |

## Objectif

Appliquer deux règles de l'utilisateur : chaque agent (développement, correction, recette) écrit un rapport de fin de session et le pousse ; les sessions menées sur le poste de l'utilisateur commencent par synchroniser `main` avec `git pull`.

## Livrables

- `rapports/README.md`, `rapports/MODELE.md`, et les rapports a posteriori de la session 00.
- Environnement `POSTE` dans `docs/ENVIRONNEMENTS.md`.
- Règles dans `CLAUDE.md`, `docs/PROCESSUS.md`, le modèle de PR et les modèles de session.
- Section « Démarrage et fin de session » dans chaque prompt de `sessions/`.

## Critères d'acceptation

- [ ] Chaque fichier de `sessions/` (développement et recette) contient la section « Démarrage et fin de session » avec le chemin exact de son rapport.
- [ ] `docs/PROCESSUS.md` dit qui écrit quel rapport, où il est poussé, et ce que fait une recette qui ne peut pas pousser.
- [ ] Le démarrage sur poste (`git checkout main && git pull`) est décrit dans `docs/ENVIRONNEMENTS.md` et `docs/PROCESSUS.md`.
- [ ] La recette garde l'interdiction de modifier le code : seul son fichier de rapport est autorisé.

## Démarrage et fin de session

- **Démarrage** : sur le poste ou le VPS, `git checkout main && git pull origin main`, puis `git checkout -b claude/project-thread-ioboek` (en cloud, vérifier que `main` est à jour avec `git fetch origin main`). Voir `docs/ENVIRONNEMENTS.md` (`POSTE`).
- **Fin** : écrire le rapport **`rapports/00b-rapports-de-session.md`** d'après `rapports/MODELE.md` et le pousser sur la branche de la session, même si la session est bloquée ou inachevée (`docs/PROCESSUS.md` §3). Une session de correction ajoute une section « Correction n° X » à ce même fichier.
