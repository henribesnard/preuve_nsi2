# Session 15 — Plan de mesures ReCyF

| Champ | Valeur |
| --- | --- |
| Phase | 1 — MVP |
| Dépend de | 14 |
| Environnement | `CLOUD` (Docker requis) |
| Secrets | aucun |
| Branche | `session/15-plan-mesures` |
| Recette | `sessions/15-plan-mesures.recette.md` |

## Objectif

Générer pour une organisation son plan de mesures ReCyF filtré selon son statut EI ou EE, sur une version précise du référentiel, et permettre d'en suivre chaque mesure.

## Entrées

- Moteur de référentiel (13), statut d'assujettissement (14). Étude module 2, entité ÉvaluationMesure.

## Livrables

1. Table `plan` (organisation, version de référentiel, date de création, statut actif / archivé) et `evaluation_mesure` (statut `non_commence` / `en_cours` / `conforme` / `non_applicable`, justification **obligatoire** pour `non_applicable`, responsable, échéance, commentaire), avec `tenant_id` et RLS.
2. Génération du plan : mesures applicables selon EI/EE ; refus si l'assujettissement n'est pas évalué ou est « non concerné » (avec possibilité explicite de créer un plan volontaire, marqué comme tel).
3. Vue par objectif : avancement (pourcentage par statut), filtres (responsable, statut, échéance dépassée), fiche mesure avec résumé, référence, correspondances vers le parcours ANSSI et Cyberdépart.
4. Modifications journalisées, historique visible sur la fiche mesure.
5. Règles de calcul de l'avancement dans `packages/domaine/plan`, testées.

## Hors périmètre

Migration entre versions (16). Preuves (17, 18).

## Critères d'acceptation

- [ ] Plan EI de la PME fictive : uniquement les mesures EI ; plan EE : mesures EI et EE, objectifs 16-20 inclus.
- [ ] `non_applicable` sans justification refusé (API et interface).
- [ ] L'avancement par objectif est correct sur un jeu de statuts de test.
- [ ] Les correspondances parcours ANSSI s'affichent sur la fiche mesure.
- [ ] Isolation RLS testée sur les nouvelles tables.

## Démarrage et fin de session

- **Démarrage** : sur le poste ou le VPS, `git checkout main && git pull origin main`, puis `git checkout -b session/15-plan-mesures` (en cloud, vérifier que `main` est à jour avec `git fetch origin main`). Voir `docs/ENVIRONNEMENTS.md` (`POSTE`).
- **Fin** : écrire le rapport **`rapports/15-plan-mesures.md`** d'après `rapports/MODELE.md` et le pousser sur la branche de la session, même si la session est bloquée ou inachevée (`docs/PROCESSUS.md` §3). Une session de correction ajoute une section « Correction n° X » à ce même fichier.
