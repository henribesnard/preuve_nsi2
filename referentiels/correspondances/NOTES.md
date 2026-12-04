# Notes — Correspondances entre référentiels

## Méthode

- Les correspondances sont **de mesure à mesure** (`source_mesure_id` → `cible_mesure_id`), avec un `type` (`equivalent`, `partiel`, `inclut`, `inclus_dans`) et une `justification` d'une phrase, conformément au schéma `schema/correspondances.schema.json` et au § « Modèle de données — Correspondance » de l'étude.
- Aucune table officielle n'existant, les liens sont établis à partir des intitulés et résumés des deux côtés (mode `resume`), puis vérifiés par `pnpm referentiel:valider` (toutes les références doivent résoudre vers des mesures existantes).
- Le **taux de couverture** est calculé par `pnpm referentiel:couverture` (`outils/referentiel/src/couverture.ts`) : pour chaque table, part des mesures source et des mesures cible ayant au moins un lien. Une mesure absente de la table (ajout dans la cible, suppression dans la source) apparaît dans les listes « sans correspondance ».

## Taux de couverture (2026-12-04)

| Table | Source avec correspondance | Cible avec correspondance |
| --- | --- | --- |
| `correspondances/recyf-2.5__recyf-2.5-test.yaml` (variante fictive) | 4/152 mesures ReCyF (2,6 %) | 4/5 mesures de la variante (80,0 %) |
| `exemple/correspondances-fictif-1.0-vers-1.1.yaml` (exemple) | 4/4 (100,0 %) | 4/5 (80,0 %) — `fictif-1.1:obj-01:m-03` ajouté |

La variante `fixtures/recyf-2.5-test/` est un **échantillon fictif** (statut `brouillon`, famille `recyf-test`) destiné à éprouver la migration entre versions (session 16) ; elle ne couvre volontairement que quelques mesures. Elle exerce chaque cas demandé :

| Cas | Réalisation |
| --- | --- |
| Renommage | `recyf-2.5:obj-01:m-03` → `recyf-2.5-test:obj-01:m-02` (`equivalent`, intitulé changé) |
| Fusion (2 → 1) | `recyf-2.5:obj-01:m-01` et `m-02` → `recyf-2.5-test:obj-01:m-01` (`inclus_dans` ×2) |
| Scission (1 → 2) | `recyf-2.5:obj-02:m-04` → `recyf-2.5-test:obj-02:m-04` et `m-05` (`inclut` ×2) |
| Ajout | `recyf-2.5-test:obj-02:m-06` existe sans lien côté source (listée « cible sans correspondance ») |
| Suppression | `recyf-2.5:obj-02:m-02` (2.A.2-EE) absente de la variante, donc sans lien (listée « source sans correspondance ») |

Ajout et suppression se lisent donc dans le rapport de couverture (absence de lien), pas dans une ligne de correspondance : le schéma exige que les deux extrémités d'un lien existent.

## Tables non produites — prérequis manquant

Les tables `recyf-2.5__parcours-anssi-<AAAA-MM>.yaml` et `cyberdepart-<AAAA-MM>__recyf-2.5.yaml` ne sont **pas** produites : le parcours ANSSI et Cyberdépart n'ont en données que leurs modules/étapes (objectifs à `mesures: []`), le détail des 58 mesures et des 12 étapes étant derrière authentification MesServicesCyber (voir `referentiels/parcours-anssi/2026-12/NOTES.md`, « en attente d'export par l'utilisateur » depuis S-03). Le schéma et le validateur exigent des liens mesure → mesure à références résolues ; aucune mesure du parcours n'étant en données, aucun lien valide ne peut être écrit sans inventer de contenu (interdit). **Pour débloquer** : export authentifié des 58 mesures et 12 étapes (et confirmation de la licence, jalon H01).

## Liens incertains à faire valider (H04)

- Correspondance thématique (non chiffrée, `non vérifié`) entre les 6 modules du parcours ANSSI et les objectifs du ReCyF : module 1 « perte de maîtrise » ↔ objectifs 1, 7, 11 (inventaire, chaîne d'approvisionnement, réponse aux incidents) ; module 2 « exposition » ↔ objectifs 4, 8 (gestion des accès, surface d'attaque) ; module 3 « failles exploitées » ↔ objectifs 9, 10 (vulnérabilités, correctifs) ; module 4 « usurpation d'identité » ↔ objectif 8 et mesures d'authentification ; module 5 « crise subie » ↔ objectifs 11, 12 (gestion de crise, continuité) ; module 6 « amélioration continue » ↔ objectifs 2, 19, 20 (gouvernance, audit, pilotage). À confirmer dès que l'export authentifié est disponible.
- Divergences d'étiquetage déjà signalées en S-02 (mesures `12.6` et `14.5`) : à valider par H04 avant toute correspondance les concernant.
