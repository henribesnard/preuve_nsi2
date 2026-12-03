# Recette de la session 25 — Connecteur GLPI

| Champ | Valeur |
| --- | --- |
| Session recettée | `sessions/25-connecteur-glpi.md` |
| Environnement | `VPS` (recommandé par l'étude) ou `CLOUD-DOCKER` — le même que la session recettée |
| Secrets | `GLPI_*` |

Tu es l'agent de recette. Tu ne modifies pas le code. Rapport poussé dans `rapports/25-connecteur-glpi.recette.md` (seul fichier que tu peux modifier), verdict en commentaire de la PR.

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

## Démarrage et fin de session

- **Démarrage** : `git checkout main && git pull origin main`, lire les passes précédentes de la session dans le « Journal des passes » de `ROADMAP.md`, puis y ajouter sur `main` ta ligne « Recette n° X », résultat « en cours » (`docs/PROCESSUS.md` §5). Ensuite `git fetch origin && git checkout <branche-de-la-PR> && git pull`.
- **Rapport** : écrire **`rapports/25-connecteur-glpi.recette.md`** d'après `rapports/MODELE.md`, avec les tableaux de `templates/rapport-recette.md` (une nouvelle recette ajoute une section « Recette n° X »). **Pousser ce seul fichier** sur la branche de la PR, puis publier le verdict en commentaire de la PR (`docs/PROCESSUS.md` §4).
- **Validée** (`VALIDÉE` ou `VALIDÉE AVEC RÉSERVES`) : **fusionner la PR toi-même** (squash, CI verte, sans conflit ; `docs/PROCESSUS.md` §7), puis sur `main` : ligne de la session à `✅ Fusionnée`, ligne de journal complétée + ligne « Fusion », sessions débloquées, bloc d'état du `README.md`.
- **Refusée** : sur `main`, ligne de la session à `🔴 À corriger`, ligne de journal complétée avec les défauts bloquants en une phrase.
