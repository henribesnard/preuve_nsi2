# Modèles documentaires

Cette section contient les modèles (gabarits à variables) utilisés par le MVP pour générer des documents.

## Moteur de gabarits

Les gabarits utilisent la syntaxe **Mustache** (ou compatible) pour l'interpolation de variables :
- Variable simple : `{{ nom_variable }}`
- Section conditionnelle : `{{#condition}} contenu {{/condition}}`
- Boucle : `{{#liste}}{{ item }}{{/liste}}`

La syntaxe est minimaliste et compatible avec les moteurs simples (pebble, Jinja2, Handlebars, Mustache).

## Variables communes

Les variables suivantes sont disponibles dans tous les modèles :

| Variable | Type | Obligatoire | Description |
| --- | --- | --- | --- |
| `date_generation` | date | oui | Date et heure de génération du document (format ISO 8601) |
| `entite_nom` | texte | oui | Nom légal de l'entité |
| `entite_siret` | texte | non | SIRET de l'entité (EI, Micro, TPE/PME) |
| `entite_siren` | texte | non | SIREN de l'entité (collectivité, établissement public) |
| `contact_responsable` | texte | oui | Nom du responsable de la sécurité ou point de contact |
| `contact_email` | texte | oui | Email du contact |
| `contact_telephone` | texte | non | Téléphone du contact |

## Modèles par domaine

### Modèles d'incidents

- **`incident/registre.yaml`** : Schéma du registre des incidents (champs à enregistrer lors du détection, qualification et suivi).
- **`incident/qualification.yaml`** : Questions de qualification pour déterminer si un incident est « important » selon la directive NIS2 et le règlement 2024/2690.
- **`incident/alerte-24h.md`** : Brouillon d'alerte précoce (notification 24 h après détection).
- **`incident/notification-72h.md`** : Brouillon de notification complète (72 h après détection).
- **`incident/rapport-final-1-mois.md`** : Brouillon de rapport final (jusqu'à 1 mois après détection).

### Modèles de rapports

- **`rapport-direction/gabarit.md`** : Rapport de synthèse pour la direction, incluant avancement, risques et décisions à prendre.
- **`rapport-direction/variables.yaml`** : Variables spécifiques au rapport de direction.

### Modèles fournisseurs

- **`fournisseurs/questionnaire.yaml`** : Questionnaire de qualification des fournisseurs de services numériques (préparé pour V1).
- **`fournisseurs/clauses-types.md`** : Clauses types pour les contrats de prestation (marqué « à relire par un avocat »).

## Validation

Chaque modèle est validé contre son schéma de métadonnées (`referentiels/schema/modele.schema.json`).

Les variables utilisées dans les gabarits Markdown/YAML doivent figurer dans la liste de métadonnées du modèle, et inversement : c'est vérifié automatiquement en CI.

## Avertissements importants

### Auto-évaluation

**Aucun modèle n'est présenté comme** :
- Un avis juridique ou une consultation légale
- Une garantie de conformité réglementaire
- Une certification ANSSI ou de tout autre organisme
- Une preuve de mise en conformité

Les modèles sont des **brouillons préparés par l'outil** : c'est l'entité elle-même qui en assume la responsabilité, qui les adapte à son contexte et qui en valide le contenu avant toute transmission officielle.

### Révision juridique

Les clauses types pour les fournisseurs (fichier `fournisseurs/clauses-types.md`) **doivent être relues par un avocat** avant d'être utilisées.
