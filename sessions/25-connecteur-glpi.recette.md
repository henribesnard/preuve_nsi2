# Recette de la session 25 — Connecteur GLPI

| Champ | Valeur |
| --- | --- |
| Session recettée | `sessions/25-connecteur-glpi.md` |
| Environnement | `VPS` (recommandé par l'étude) ou `CLOUD-DOCKER` — le même que la session recettée |
| Secrets | `GLPI_*` |

Tu es l'agent de recette. Tu ne modifies pas le code. Rapport selon `templates/rapport-recette.md`, en commentaire de la PR.

## Préparation

Recréer l'instance GLPI de test **depuis zéro** avec `infra/glpi/docker-compose.yml` et `infra/glpi/peupler`, puis lancer les tests d'intégration.

## Checklist spécifique

| # | Vérification | Bloquant |
| --- | --- | --- |
| 1 | Instance recréée et peuplée sans étape manuelle | oui |
| 2 | Tests d'intégration v2 et v1 verts | oui |
| 3 | Recouper 5 actifs entre GLPI (interface web) et Preuve NIS2 | oui |
| 4 | Ajouter un ordinateur dans GLPI, relancer la collecte : un seul nouvel actif | oui |
| 5 | Profil GLPI en lecture seule (tenter une écriture par l'API avec ce compte : refus) | oui |
| 6 | Secrets absents des logs, preuves et du dépôt | oui |
