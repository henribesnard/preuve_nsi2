# Session 06 — Modèles documentaires

| Champ | Valeur |
| --- | --- |
| Phase | 0 — Contenu préalable |
| Dépend de | 01 |
| Environnement | `CLOUD-WEB` |
| Secrets | aucun |
| Branche | `session/06-modeles-documents` |
| Recette | `sessions/06-modeles-documents.recette.md` |

## Objectif

Rédiger les modèles dont le MVP a besoin, sous forme de gabarits à variables : registre d'incident, brouillons de notification 24 h / 72 h / 1 mois, rapport pour la direction, questionnaire fournisseur.

## Entrées

- Directive 2022/2555 art. 23 (contenu de l'alerte précoce, de la notification et du rapport final).
- Règlement d'exécution 2024/2690 (critères d'incident important pour les fournisseurs numériques, dont les MSSP).
- Pages publiques du CERT-FR sur la déclaration d'incident (`www.cert.ssi.gouv.fr`, `cyber.gouv.fr`) : champs demandés par le formulaire, si publics.
- Étude : modules 5, 6 et 7, § « Modèles ».
- `modele.schema.json` (session 01).

## Livrables

Dans `modeles/` :

1. `incident/registre.yaml` : champs du registre (dates de détection, de prise de connaissance, de qualification, de l'alerte 24 h, de la notification 72 h, du rapport final ; critères d'importance ; impacts ; mesures prises).
2. `incident/qualification.yaml` : questions de qualification « important ou non », générales (art. 23 §3) et spécifiques aux fournisseurs numériques (2024/2690), chacune sourcée.
3. `incident/alerte-24h.md`, `incident/notification-72h.md`, `incident/rapport-final-1-mois.md` : gabarits Markdown à variables `{{ variable }}`, calqués sur les rubriques publiques du CERT-FR (ou sur l'art. 23 si le formulaire n'est pas public, marqué `non vérifié`). Bandeau : « Brouillon préparé par l'outil. La notification est faite par l'entité elle-même. »
4. `rapport-direction/gabarit.md` + `variables.yaml` : avancement par objectif, mesures en retard, preuves expirées, incidents de la période, risques, **décisions à prendre**, attestation de formation des dirigeants, mention « pas une certification ».
5. `fournisseurs/questionnaire.yaml` (pour V1, préparé dès maintenant) et `fournisseurs/clauses-types.md` marqué « à relire par un avocat (H08) ».
6. `modeles/README.md` : moteur de gabarits retenu (syntaxe simple, ex. Mustache), liste des variables communes.

## Critères d'acceptation

- [ ] Chaque modèle a ses métadonnées valides au schéma ; chaque variable utilisée dans un gabarit est déclarée, et inversement (vérifié par un test en CI).
- [ ] Les trois brouillons d'incident couvrent tous les éléments de l'art. 23 §4, avec la source.
- [ ] Aucun modèle ne suggère que l'outil envoie la notification ni qu'il certifie quoi que ce soit.
- [ ] Les textes juridiques (clauses) sont explicitement marqués « à relire par un avocat ».

## Démarrage et fin de session

- **Démarrage** : `git checkout main && git pull origin main`, lire les passes précédentes de la session dans le « Journal des passes » de `ROADMAP.md`, puis y ouvrir ta passe sur `main` (ligne de la session à `🔵 En cours`, ligne de journal résultat « en cours » ; `docs/PROCESSUS.md` §5). Ensuite `git checkout -b session/06-modeles-documents` (ou, pour une correction, `git checkout session/06-modeles-documents && git pull`).
- **Pendant** : la PR ne modifie ni `ROADMAP.md` ni le bloc d'état du `README.md`.
- **Fin** : écrire le rapport **`rapports/06-modeles-documents.md`** d'après `rapports/MODELE.md` et le pousser sur la branche, même si la session est bloquée (une correction ajoute une section « Correction n° X »). Puis sur `main` : ligne de la session à `🟡 En recette` (ou `⏸ Bloquée`) avec le numéro de PR, ligne de journal complétée (`docs/PROCESSUS.md` §3). Ne jamais fusionner.
