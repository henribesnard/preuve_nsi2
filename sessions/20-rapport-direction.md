# Session 20 — Rapport pour la direction (PDF)

| Champ | Valeur |
| --- | --- |
| Phase | 1 — MVP |
| Dépend de | 15, 17, 06 |
| Environnement | `CLOUD` (Docker requis, Chromium) |
| Secrets | aucun |
| Branche | `session/20-rapport-direction` |
| Recette | `sessions/20-rapport-direction.recette.md` |

## Objectif

Produire le rapport PDF pour la direction, qui sert l'obligation d'approbation des mesures par les dirigeants, et le conserver dans le coffre comme preuve horodatée.

## Entrées

- `modeles/rapport-direction/` (06), plan (15), coffre (17), incidents (19 si fusionnée, sinon section vide documentée). Étude module 7.

## Livrables

1. Table `formation_dirigeant` (dirigeant, date, organisme, preuve liée) avec RLS, et saisie dans l'interface.
2. Job worker : rendu HTML du gabarit puis PDF par Chromium headless ; contenu : avancement par objectif, mesures en retard, preuves expirées, incidents de la période, risques, décisions à prendre (saisies avant génération), attestation de formation des dirigeants, date et version du référentiel, mention « Auto-évaluation, pas une certification ».
3. Le PDF est enregistré dans le coffre (17) comme preuve (`source: rapport`), avec son SHA-256 affiché en pied de page de l'écran et dans le journal.
4. Emplacement prévu pour la marque blanche (logo, nom, couleur) alimenté par des valeurs par défaut ; la session 21 les branche.
5. Signature et horodatage qualifiés eIDAS : **non** (V1), point d'extension documenté.

## Critères d'acceptation

- [ ] Test : générer le rapport de la PME fictive ; le texte extrait du PDF contient chaque section et les bons pourcentages.
- [ ] Le PDF est dans le coffre, verrouillé, et son empreinte en base correspond au fichier téléchargé.
- [ ] Génération en moins de 30 s sur les données fictives (mesuré dans le test).
- [ ] Mention « pas une certification » présente.

## Démarrage et fin de session

- **Démarrage** : `git checkout main && git pull origin main`, lire les passes précédentes de la session dans le « Journal des passes » de `ROADMAP.md`, puis y ouvrir ta passe sur `main` (ligne de la session à `🔵 En cours`, ligne de journal résultat « en cours » ; `docs/PROCESSUS.md` §5). Ensuite `git checkout -b session/20-rapport-direction` (ou, pour une correction, `git checkout session/20-rapport-direction && git pull`).
- **Pendant** : la PR ne modifie ni `ROADMAP.md` ni le bloc d'état du `README.md`.
- **Fin** : écrire le rapport **`rapports/20-rapport-direction.md`** d'après `rapports/MODELE.md` et le pousser sur la branche, même si la session est bloquée (une correction ajoute une section « Correction n° X »). Puis sur `main` : ligne de la session à `🟡 En recette` (ou `⏸ Bloquée`) avec le numéro de PR, ligne de journal complétée (`docs/PROCESSUS.md` §3). Ne jamais fusionner.
