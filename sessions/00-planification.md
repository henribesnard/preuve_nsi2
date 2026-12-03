# Session 00 — Planification des sessions

| Champ | Valeur |
| --- | --- |
| Phase | 0 — Préparation |
| Dépend de | — |
| Environnement | `CLOUD` |
| Secrets | aucun |
| Branche | `claude/project-thread-ioboek` (imposée par l'environnement) |
| Recette | `sessions/00-planification.recette.md` |

## Objectif

Doter le dépôt d'un plan lisible par n'importe qui : où en est le projet, quelle est la prochaine session, comment chaque session est développée, recettée et fusionnée. Documentation et prompts uniquement, aucun code applicatif.

## Entrées

- `docs/etude/preuve-nis2-etude.md` (étude avant développement, 03/12/2026).

## Livrables

- `README.md`, `CLAUDE.md`, `ROADMAP.md`.
- `docs/PROCESSUS.md`, `docs/ENVIRONNEMENTS.md`, `docs/ARCHITECTURE.md`, `docs/JALONS-HUMAINS.md`.
- `.github/pull_request_template.md`, `templates/` (session, recette, rapport de recette).
- Un prompt de développement et un prompt de recette pour chaque session 01 à 08, 10 à 28 et 27b.

## Critères d'acceptation

- [ ] Chaque session listée dans `ROADMAP.md` a ses deux fichiers dans `sessions/`, et inversement.
- [ ] Chaque fichier de session indique phase, dépendances, environnement, secrets (noms seulement), branche, recette.
- [ ] Le périmètre MVP de l'étude (assujettissement, plan ReCyF versionné, coffre de preuves, registre d'incidents, rapport direction, console MSSP, import CSV, Entra ID, GLPI) est couvert par au moins une session.
- [ ] Les tâches humaines de l'étude (lettre ANSSI, entretiens, précommandes, MSSP partenaires, validation du contenu, juridique) sont des jalons `H..`, jamais des sessions d'agent.
- [ ] Aucune valeur de secret dans le dépôt.

## Démarrage et fin de session

- **Démarrage** : sur le poste ou le VPS, `git checkout main && git pull origin main`, puis `git checkout -b claude/project-thread-ioboek` (en cloud, vérifier que `main` est à jour avec `git fetch origin main`). Voir `docs/ENVIRONNEMENTS.md` (`POSTE`).
- **Fin** : écrire le rapport **`rapports/00-planification.md`** d'après `rapports/MODELE.md` et le pousser sur la branche de la session, même si la session est bloquée ou inachevée (`docs/PROCESSUS.md` §3). Une session de correction ajoute une section « Correction n° X » à ce même fichier.
