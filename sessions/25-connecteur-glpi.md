# Session 25 — Connecteur GLPI

| Champ | Valeur |
| --- | --- |
| Phase | 1 — MVP |
| Dépend de | 23, H07 (VPS) — ou aucun jalon si `CLOUD-DOCKER` |
| Environnement | `VPS` (recommandé par l'étude) ou `CLOUD-DOCKER` |
| Secrets | `GLPI_BASE_URL`, `GLPI_OAUTH_CLIENT_ID`, `GLPI_OAUTH_CLIENT_SECRET`, `GLPI_API_USERNAME`, `GLPI_API_PASSWORD`, `GLPI_APP_TOKEN`, `GLPI_USER_TOKEN` |
| Branche | `session/25-connecteur-glpi` |
| Recette | `sessions/25-connecteur-glpi.recette.md` (même environnement) |

## Objectif

Collecter l'inventaire (matériels, logiciels, contrats) depuis GLPI, très répandu dans les PME et les collectivités, et en faire des actifs et une preuve d'inventaire.

## Entrées

- Cadre des connecteurs (23), `donnees-fictives/glpi/` et son script de peuplement (07). Étude § « Intégrations — GLPI ».
- Documentation de l'API v2 de GLPI 11 (OAuth2) et de l'API v1 (à vérifier au moment de la session).

## Livrables

1. `infra/glpi/docker-compose.yml` : GLPI 11 + base de données, pour une instance de **test** ; script `infra/glpi/peupler` qui crée les données fictives et un client OAuth2 et un compte technique. Sur le VPS, les valeurs vont dans `/opt/preuve-nis2/.env` ; en `CLOUD-DOCKER`, elles sont générées localement et ne quittent pas le conteneur.
2. `packages/connecteurs/glpi` : client API v2 (OAuth2) avec repli API v1 (jetons d'application et d'utilisateur), pagination, limitation de débit.
3. Collectes : ordinateurs et serveurs, logiciels installés, contrats → actifs (dédoublonnage de 22) + preuve « inventaire » horodatée rattachée aux mesures d'inventaire du ReCyF.
4. `docs/connecteurs/glpi.md` : droits minimaux du profil GLPI, versions testées.
5. Tests : unitaires sur réponses simulées ; intégration contre l'instance de test peuplée.

## Critères d'acceptation

- [ ] L'instance de test se crée et se peuple par script, sans étape manuelle.
- [ ] Test d'intégration vert en API v2 ; test de repli API v1 vert.
- [ ] Nombre d'actifs importés = nombre d'objets dans GLPI peuplé.
- [ ] Compte GLPI en lecture seule ; secrets absents des logs et des preuves.
- [ ] Aucun secret ni URL de VPS réelle dans le dépôt.

## Démarrage et fin de session

- **Démarrage** : `git checkout main && git pull origin main`, lire les passes précédentes de la session dans le « Journal des passes » de `ROADMAP.md`, puis y ouvrir ta passe sur `main` (ligne de la session à `🔵 En cours`, ligne de journal résultat « en cours » ; `docs/PROCESSUS.md` §5). Ensuite `git checkout -b session/25-connecteur-glpi` (ou, pour une correction, `git checkout session/25-connecteur-glpi && git pull`).
- **Pendant** : la PR ne modifie ni `ROADMAP.md` ni le bloc d'état du `README.md`.
- **Fin** : écrire le rapport **`rapports/25-connecteur-glpi.md`** d'après `rapports/MODELE.md` et le pousser sur la branche, même si la session est bloquée (une correction ajoute une section « Correction n° X »). Puis sur `main` : ligne de la session à `🟡 En recette` (ou `⏸ Bloquée`) avec le numéro de PR, ligne de journal complétée (`docs/PROCESSUS.md` §3). Ne jamais fusionner.
