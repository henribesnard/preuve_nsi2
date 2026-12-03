# Session 08 — Maquette cliquable pour les entretiens

| Champ | Valeur |
| --- | --- |
| Phase | 0 — Contenu préalable |
| Dépend de | 02, 05, 06, 07 |
| Environnement | `CLOUD` |
| Secrets | aucun |
| Branche | `session/08-maquette` |
| Recette | `sessions/08-maquette.recette.md` |

## Objectif

Produire une maquette cliquable **statique** (HTML, CSS, un peu de JavaScript, aucun serveur) qui montre le parcours complet sur les données fictives, pour les 15 entretiens du jalon H02.

## Entrées

- `donnees-fictives/` (07), `referentiels/recyf/2.5/` (02), `referentiels/assujettissement/` (05), `modeles/` (06).
- Étude : § « Périmètre fonctionnel », § « Flux principal », § « Freins et parades ».

## Livrables

`maquette/` :

1. Écrans : accueil MSSP (portefeuille de clients), « Suis-je concerné ? » (questionnaire puis résultat avec critères cités et mentions), plan de mesures ReCyF filtré EI/EE (avancement par objectif), fiche mesure avec preuves et date de validité, ajout de preuve, registre d'incident avec compte à rebours 24 h / 72 h / 1 mois et brouillon, aperçu du rapport pour la direction, réglages de marque blanche.
2. Données chargées depuis des JSON générés à partir des YAML du dépôt par un script (`pnpm maquette:donnees`), pas recopiées à la main.
3. Bandeau permanent « Maquette — données fictives ».
4. `maquette/README.md` : comment l'ouvrir (fichier local ou serveur statique), scénario de démonstration de 10 minutes pour les entretiens, questions à poser à chaque écran (support pour H02, que l'utilisateur mène lui-même).
5. Captures de chaque écran générées par Playwright (`pnpm maquette:captures`, sortie non commitée).

## Hors périmètre

Toute logique serveur, authentification, persistance. Mise en ligne publique (l'utilisateur décide ; le dépôt étant public, la maquette ne contient que du fictif).

## Critères d'acceptation

- [ ] S'ouvre sans serveur ni réseau (`file://`) dans Chromium ; aucune erreur console.
- [ ] Tous les écrans sont reliés ; le parcours MSSP → client → assujettissement → plan → preuve → incident → rapport se fait en clics.
- [ ] Les textes d'assujettissement portent les mentions de la session 05.
- [ ] Utilisable sur un écran de 1280 px et lisible sur tablette.
- [ ] Un test Playwright parcourt le scénario de démonstration en CI.

## Démarrage et fin de session

- **Démarrage** : `git checkout main && git pull origin main`, lire les passes précédentes de la session dans le « Journal des passes » de `ROADMAP.md`, puis y ouvrir ta passe sur `main` (ligne de la session à `🔵 En cours`, ligne de journal résultat « en cours » ; `docs/PROCESSUS.md` §5). Ensuite `git checkout -b session/08-maquette` (ou, pour une correction, `git checkout session/08-maquette && git pull`).
- **Pendant** : la PR ne modifie ni `ROADMAP.md` ni le bloc d'état du `README.md`.
- **Fin** : écrire le rapport **`rapports/08-maquette.md`** d'après `rapports/MODELE.md` et le pousser sur la branche, même si la session est bloquée (une correction ajoute une section « Correction n° X »). Puis sur `main` : ligne de la session à `🟡 En recette` (ou `⏸ Bloquée`) avec le numéro de PR, ligne de journal complétée (`docs/PROCESSUS.md` §3). Ne jamais fusionner.
