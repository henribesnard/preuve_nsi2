# Session 13 — Moteur de référentiel versionné

| Champ | Valeur |
| --- | --- |
| Phase | 1 — MVP |
| Dépend de | 11, 04 |
| Environnement | `CLOUD` (Docker requis) |
| Secrets | aucun |
| Branche | `session/13-moteur-referentiel` |
| Recette | `sessions/13-moteur-referentiel.recette.md` |

## Objectif

Charger en base les référentiels de la phase 0 (ReCyF, parcours ANSSI, Cyberdépart, correspondances, arbre d'assujettissement) sous forme de versions immuables, et permettre d'importer une nouvelle version **sans redéploiement** (frein n° 1 de l'étude).

## Entrées

- `referentiels/` et ses schémas (01 à 05), `outils/referentiel/`.
- `docs/ARCHITECTURE.md` règles 4 et 5.

## Livrables

1. Tables globales (liste blanche du test garde-fou de 11) : `referentiel` (famille, version, statut `brouillon` / `publie` / `retire`, empreinte du paquet), `objectif`, `mesure`, `correspondance`, `arbre_assujettissement`. Lecture seule pour le rôle applicatif.
2. Import d'un **paquet** (dossier ou archive zip de YAML) : validation par les schémas de 01, import idempotent (même empreinte → aucun changement), refus de modifier une version publiée (il faut une nouvelle version).
3. Commande `pnpm referentiel:importer <chemin>` et écran d'administration (rôle `plateforme_admin`) d'import d'un zip, avec rapport de validation.
4. Publication et retrait d'une version (journalisés).
5. API en lecture : liste des référentiels et versions, objectifs et mesures filtrables par étiquette EI/EE, correspondances d'une mesure.
6. Écran de consultation du référentiel (objectifs, mesures, correspondances).
7. Graine de dev : `pnpm db:seed` importe tout `referentiels/` (dont la variante de test `recyf-2.5-test`, non publiée par défaut).

## Critères d'acceptation

- [ ] Importer deux fois le même paquet : aucune ligne modifiée.
- [ ] Modifier un YAML d'une version publiée puis réimporter : refus explicite.
- [ ] Importer `recyf-2.5-test` via l'écran d'administration sans redémarrer l'application : la version apparaît.
- [ ] Filtre EI : aucune mesure étiquetée EE seule n'apparaît.
- [ ] Le rôle applicatif ne peut pas écrire dans les tables de référentiel (seule la fonction d'import, avec un rôle dédié, le peut).

## Démarrage et fin de session

- **Démarrage** : sur le poste ou le VPS, `git checkout main && git pull origin main`, puis `git checkout -b session/13-moteur-referentiel` (en cloud, vérifier que `main` est à jour avec `git fetch origin main`). Voir `docs/ENVIRONNEMENTS.md` (`POSTE`).
- **Fin** : écrire le rapport **`rapports/13-moteur-referentiel.md`** d'après `rapports/MODELE.md` et le pousser sur la branche de la session, même si la session est bloquée ou inachevée (`docs/PROCESSUS.md` §3). Une session de correction ajoute une section « Correction n° X » à ce même fichier.
