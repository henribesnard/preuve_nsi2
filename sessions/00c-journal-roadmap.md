# Session 00c — ROADMAP journal commun et fusion par la recette

| Champ | Valeur |
| --- | --- |
| Phase | 0 — Préparation |
| Dépend de | 00b |
| Environnement | `CLOUD` |
| Secrets | aucun |
| Branche | `claude/project-thread-ioboek` (imposée par l'environnement) |
| Recette | `sessions/00c-journal-roadmap.recette.md` |

## Objectif

Appliquer trois règles de l'utilisateur (03/12/2026) :

1. `ROADMAP.md` est le journal commun : chaque agent (développement, correction, recette) y consigne le récapitulatif de **chaque passe**, numérotée, au fil de l'eau.
2. `ROADMAP.md` reflète l'état réel du projet quel que soit l'état des branches et des PR : il est donc tenu **directement sur `main`**, et les PR de session ne le modifient plus.
3. L'agent de recette **fusionne lui-même** la PR qu'il valide.

Et rattraper dans le journal les passes des sessions 00, 00b et 01.

## Livrables

- `ROADMAP.md` : légende réécrite, ligne 00c, état réel de la 01, section « Journal des passes » avec les passes de 00, 00b, 01 et 00c.
- `docs/PROCESSUS.md` réécrit (§2 à §7), `CLAUDE.md`, `README.md`, `rapports/README.md`, `docs/ENVIRONNEMENTS.md` (`POSTE`), modèle de PR, modèles de session et de rapport de recette.
- Section « Démarrage et fin de session » de chaque prompt de `sessions/` réécrite (journal sur `main`, fusion par la recette).
- `rapports/00c-journal-roadmap.md`.

**Exception d'amorçage** : cette PR modifie `ROADMAP.md` elle-même, puisque la règle « mise à jour sur `main` » n'existe pas encore avant sa fusion.

## Critères d'acceptation

- [ ] `docs/PROCESSUS.md` dit qui écrit quoi dans `ROADMAP.md`, à quel moment, comment pousser sur `main` sans quitter sa branche, et que faire si la poussée sur `main` est impossible.
- [ ] La numérotation des passes est définie (développement, recette n° X, correction n° X) ; aucune ligne n'est effacée.
- [ ] L'agent de recette fusionne lui-même après `VALIDÉE` ou `VALIDÉE AVEC RÉSERVES`, avec des conditions vérifiables (CI verte, sans conflit, rapports présents) ; un agent de développement ou de correction ne fusionne jamais.
- [ ] Chaque prompt de `sessions/` reprend ces règles avec ses chemins exacts.
- [ ] Le journal contient les passes de 00, 00b et 01, fidèles aux commits, commentaires de PR et rapports.
