# Référentiels en données

Ce dossier contient les données versionnées des référentiels de sécurité (ReCyF, parcours ANSSI, etc.), les correspondances entre eux, les arbres d'assujettissement et les modèles documentaires.

## Structure

```
referentiels/
  schema/                     JSON Schema (draft 2020-12) de chaque type de fichier
  exemple/                    Données fictives servant de démonstration et de test
    fictif-1.0/               Version 1.0 du référentiel fictif
      referentiel.yaml        Métadonnées de la version
      objectifs.yaml          Objectifs et mesures
      assujettissement.yaml   Arbre d'assujettissement
      modele.yaml             Modèle documentaire
    fictif-1.1/               Version 1.1 du même référentiel
      referentiel.yaml
      objectifs.yaml
    correspondances-fictif-1.0-vers-1.1.yaml
  correspondances/              Tables de correspondance entre référentiels (mesure à mesure)
  fixtures/                    Jeux de données fictifs de test
    recyf-2.5-test/            Variante fictive du ReCyF v2.5 (statut brouillon, famille recyf-test)
```

Chaque version d'un référentiel occupe un dossier nommé `{famille}-{version}` (ex. `recyf-2.5`). Ce dossier contient au minimum `referentiel.yaml` (métadonnées) et `objectifs.yaml` (objectifs et mesures). Les correspondances entre référentiels sont à la racine du dossier parent.

## Convention d'identifiants stables

Les identifiants suivent le format : `{referentiel_id}:{type}-{numero}` avec des segments séparés par `:`.

Exemples :
- Référentiel : `recyf-2.5`
- Objectif : `recyf-2.5:obj-03`
- Mesure : `recyf-2.5:obj-03:m-02`

**Règle fondamentale** : un identifiant publié ne change jamais. Il sert de clé stable pour les correspondances, les évaluations et l'historique.

## Format des fichiers

Tous les fichiers de données sont en YAML. Chaque fichier est validé par un JSON Schema dans `schema/`.

| Fichier | Schéma | Description |
| --- | --- | --- |
| `referentiel.yaml` | `referentiel.schema.json` | Métadonnées d'une version (id, famille, version, date, statut, mode_texte, licence) |
| `objectifs.yaml` | `objectifs.schema.json` | Objectifs et mesures avec applicabilité EI, EE ou EI+EE |
| `correspondances-*.yaml` | `correspondances.schema.json` | Liens source-cible entre mesures (equivalent, partiel, inclut, inclus_dans) |
| `assujettissement.yaml` | `assujettissement.schema.json` | Questions, règles et résultats (EI, EE, non_concerne, a_approfondir) |
| `modele.yaml` | `modele.schema.json` | Modèle documentaire et ses variables |

### mode_texte

- `resume` : seules la structure et les résumés sont inclus (pas de texte officiel).
- `integral` : le texte officiel peut figurer dans `texte_officiel` des mesures.

Si `mode_texte = resume`, toute présence de `texte_officiel` dans les mesures est une erreur de validation.

## Commandes

Depuis la racine du dépôt :

```bash
# Installer les dépendances
pnpm install

# Valider tous les référentiels contre les schémas
pnpm referentiel:valider

# Exporter en XLSX et CSV dans exports/
pnpm referentiel:exporter

# Taux de couverture des tables de correspondances
pnpm referentiel:couverture
```

## Ajouter une version de référentiel

1. Créer un dossier `referentiels/{famille}-{version}/` (ex. `recyf-2.5/`).
2. Y placer `referentiel.yaml` et `objectifs.yaml` conformes aux schémas.
3. Ajouter les fichiers optionnels (`assujettissement.yaml`, `modele.yaml`).
4. Ajouter les correspondances si elles existent (`correspondances-{src}-vers-{cible}.yaml`).
5. Lancer `pnpm referentiel:valider` pour vérifier.
