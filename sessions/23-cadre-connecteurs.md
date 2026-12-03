# Session 23 — Cadre des connecteurs

| Champ | Valeur |
| --- | --- |
| Phase | 1 — MVP |
| Dépend de | 22 |
| Environnement | `CLOUD` (Docker requis) |
| Secrets | aucun (`CONNECTEURS_MASTER_KEY` factice de dev dans `.env.example`) |
| Branche | `session/23-cadre-connecteurs` |
| Recette | `sessions/23-cadre-connecteurs.recette.md` |

## Objectif

Permettre d'ajouter un connecteur sans toucher au cœur : interface commune, identifiants chiffrés, planification par le worker, journal des exécutions, et production automatique d'actifs et de preuves.

## Entrées

- Étude § « Connecteurs », module 4. Actifs (22), coffre (17), worker (10).

## Livrables

1. `packages/connecteurs` : interface `Connecteur` (`id`, `version`, schéma de configuration, `testerConnexion`, `collecter` → actifs + constats + pièces brutes), registre des connecteurs.
2. Table `connexion` (tenant, organisation, type, configuration, identifiants **chiffrés** par `CONNECTEURS_MASTER_KEY` en enveloppe, planification, état) et `execution_connecteur` (début, fin, statut, compteurs, erreur), avec RLS.
3. Worker : exécution planifiée et à la demande, nouvelle tentative avec attente croissante, délai maximal, une exécution à la fois par connexion.
4. Résultat d'une collecte : actifs mis à jour (même logique de dédoublonnage que 22), **preuve automatique** dans le coffre (instantané JSON horodaté + empreinte, `source: connecteur:<id>`), rattachée aux mesures selon une table de correspondance déclarée par le connecteur.
5. Interface : liste des connexions, ajout, test de connexion, lancement manuel, historique des exécutions. Les identifiants ne sont jamais réaffichés.
6. Connecteur `demo` (fictif, lit `donnees-fictives/`) qui sert aux tests.
7. `docs/CONNECTEURS.md` : écrire un connecteur en 5 étapes.

## Critères d'acceptation

- [ ] Test : le connecteur `demo` crée actifs et preuve automatique rattachée aux bonnes mesures.
- [ ] Test : les identifiants en base sont chiffrés ; ils ne figurent dans aucun log ni réponse d'API.
- [ ] Test : échec réseau simulé → nouvelles tentatives puis statut « échec » journalisé, sans preuve partielle.
- [ ] Ajouter un connecteur ne demande de modifier aucun fichier hors de son dossier et du registre.

## Démarrage et fin de session

- **Démarrage** : `git checkout main && git pull origin main`, lire les passes précédentes de la session dans le « Journal des passes » de `ROADMAP.md`, puis y ouvrir ta passe sur `main` (ligne de la session à `🔵 En cours`, ligne de journal résultat « en cours » ; `docs/PROCESSUS.md` §5). Ensuite `git checkout -b session/23-cadre-connecteurs` (ou, pour une correction, `git checkout session/23-cadre-connecteurs && git pull`).
- **Pendant** : la PR ne modifie ni `ROADMAP.md` ni le bloc d'état du `README.md`.
- **Fin** : écrire le rapport **`rapports/23-cadre-connecteurs.md`** d'après `rapports/MODELE.md` et le pousser sur la branche, même si la session est bloquée (une correction ajoute une section « Correction n° X »). Puis sur `main` : ligne de la session à `🟡 En recette` (ou `⏸ Bloquée`) avec le numéro de PR, ligne de journal complétée (`docs/PROCESSUS.md` §3). Ne jamais fusionner.
