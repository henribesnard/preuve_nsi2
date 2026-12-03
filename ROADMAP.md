# Feuille de route — de la phase 0 au MVP

Ce fichier est **la source de vérité** de l'avancement. Il est mis à jour dans chaque PR de session selon la règle du §5 de [`docs/PROCESSUS.md`](docs/PROCESSUS.md) : une PR décrit l'état du dépôt **après** sa fusion.

## Légende des états

| État | Signification | Où il apparaît |
| --- | --- | --- |
| ⬜ À faire | Pas commencée | `main` |
| 🔵 En cours | Un agent de développement travaille (PR brouillon ouverte) | Label `session:en-cours` sur la PR |
| 🟡 En recette | PR prête, un agent de recette distinct la vérifie | Label `session:en-recette` |
| 🔴 À corriger | Recette refusée, une session de correction est à lancer | Label `session:a-corriger` |
| ✅ Fusionnée | Recette `VALIDÉE` puis PR fusionnée | `main` |
| ⏸ Bloquée | Attend un jalon humain (colonne « Dépend de ») | `main` |

**Prochaine session à lancer** = la première ligne `⬜ À faire` dont toutes les dépendances sont `✅` et tous les jalons `H..` levés. Plusieurs sessions peuvent tourner en parallèle si leurs dépendances le permettent.

## Phase 0 — Contenu préalable et validation (S1-S8 de l'étude)

Objectif : le référentiel, l'arbre d'assujettissement, les modèles et les jeux fictifs existent **en données versionnées**, et une maquette cliquable sert aux entretiens. Aucun code applicatif.

| N° | Session | Dépend de | Environnement | Secrets | État | PR |
| --- | --- | --- | --- | --- | --- | --- |
| 00 | [Planification des sessions](sessions/00-planification.md) | — | CLOUD | aucun | ✅ Fusionnée | #1 |
| 00b | [Rapports de fin de session et démarrage sur poste](sessions/00b-rapports-de-session.md) | 00 | CLOUD | aucun | ✅ Fusionnée | #2 |
| 01 | [Format du référentiel en données](sessions/01-format-referentiel.md) | 00b | CLOUD | aucun | ✅ Fusionnée | #3 |
| 02 | [Référentiel ReCyF v2.5 en données](sessions/02-referentiel-recyf.md) | 01 | CLOUD-WEB | aucun | ⬜ À faire | |
| 03 | [Parcours ANSSI (58 mesures, Cyberdépart)](sessions/03-parcours-anssi.md) | 01 | CLOUD-WEB | aucun | ⬜ À faire | |
| 04 | [Correspondances entre référentiels](sessions/04-correspondances.md) | 02, 03 | CLOUD | aucun | ⬜ À faire | |
| 05 | [Arbre d'assujettissement](sessions/05-arbre-assujettissement.md) | 01 | CLOUD-WEB | aucun | ⬜ À faire | |
| 06 | [Modèles documentaires](sessions/06-modeles-documents.md) | 01 | CLOUD-WEB | aucun | ⬜ À faire | |
| 07 | [Jeux de données fictifs](sessions/07-jeux-fictifs.md) | 01 | CLOUD | aucun | ⬜ À faire | |
| 08 | [Maquette cliquable](sessions/08-maquette.md) | 02, 05, 06, 07 | CLOUD | aucun | ⬜ À faire | |

**Porte G0 (fin de phase 0)** : jalon humain **H05** — 5 précommandes dont 2 via des MSSP à J+60, et position de l'ANSSI sur la licence (H01). La phase 1 ne démarre qu'après la décision de l'utilisateur sur cette porte.

## Phase 1 — MVP (S9-S20 de l'étude)

Périmètre : assujettissement, plan ReCyF versionné, coffre de preuves, registre d'incidents, rapport pour la direction, console MSSP, import CSV, Entra ID, GLPI.

**Arbitrage iTop** : l'étude classe iTop « MVP 2 » dans le § « Intégrations » mais le place en V1 dans le § « Plan de développement ». Ce plan retient la seconde lecture : **iTop est reporté en V1**, le MVP se limitant à GLPI, Entra ID et l'import CSV. Le cadre des connecteurs (23) permet de l'ajouter sans toucher au cœur.

Une session dont un jalon humain n'est pas levé est `⏸ Bloquée` ; elle passe à `⬜ À faire` quand l'utilisateur lève le jalon. La 25 reste `⬜` car l'environnement `CLOUD-DOCKER` ne dépend d'aucun jalon.

| N° | Session | Dépend de | Environnement | Secrets | État | PR |
| --- | --- | --- | --- | --- | --- | --- |
| 10 | [Socle technique](sessions/10-socle-technique.md) | H05, 01 | CLOUD | aucun | ⏸ Bloquée | |
| 11 | [Multi-tenant RLS et journal d'audit](sessions/11-multi-tenant-rls.md) | 10 | CLOUD | aucun | ⬜ À faire | |
| 12 | [Identité Keycloak, MFA et rôles](sessions/12-identite-keycloak.md) | 11 | CLOUD | aucun | ⬜ À faire | |
| 13 | [Moteur de référentiel versionné](sessions/13-moteur-referentiel.md) | 11, 04 | CLOUD | aucun | ⬜ À faire | |
| 14 | [Module « Suis-je concerné ? »](sessions/14-assujettissement.md) | 12, 13, 05 | CLOUD | aucun | ⬜ À faire | |
| 15 | [Plan de mesures ReCyF](sessions/15-plan-mesures.md) | 14 | CLOUD | aucun | ⬜ À faire | |
| 16 | [Migration entre versions du référentiel](sessions/16-migration-version.md) | 15 | CLOUD | aucun | ⬜ À faire | |
| 17 | [Coffre de preuves : stockage WORM chiffré](sessions/17-coffre-stockage.md) | 12 | CLOUD | aucun | ⬜ À faire | |
| 18 | [Coffre de preuves : rattachement et relances](sessions/18-coffre-relances.md) | 15, 17 | CLOUD | aucun | ⬜ À faire | |
| 19 | [Registre des incidents](sessions/19-registre-incidents.md) | 12, 06 | CLOUD | aucun | ⬜ À faire | |
| 20 | [Rapport pour la direction (PDF)](sessions/20-rapport-direction.md) | 15, 17, 06 | CLOUD | aucun | ⬜ À faire | |
| 21 | [Console MSSP et marque blanche](sessions/21-console-mssp.md) | 18, 19, 20 | CLOUD | aucun | ⬜ À faire | |
| 22 | [Import CSV / XLSX tolérant](sessions/22-import-csv.md) | 15, 17, 07 | CLOUD | aucun | ⬜ À faire | |
| 23 | [Cadre des connecteurs](sessions/23-cadre-connecteurs.md) | 22 | CLOUD | aucun | ⬜ À faire | |
| 24 | [Connecteur Entra ID](sessions/24-connecteur-entra.md) | 23, H06 | CLOUD-ENTRA | `ENTRA_TEST_*` | ⏸ Bloquée | |
| 25 | [Connecteur GLPI](sessions/25-connecteur-glpi.md) | 23, H07 (si VPS) | VPS (ou CLOUD-DOCKER) | `GLPI_*` | ⬜ À faire | |
| 26 | [Déploiement de démonstration sur le VPS](sessions/26-deploiement-vps.md) | 21, H07 | VPS | `VPS_*`, `SMTP_*`, clés maîtres | ⏸ Bloquée | |
| 27 | [Durcissement sécurité applicative et CI](sessions/27-durcissement-securite.md) | 21, 22, 24, 25 | CLOUD | aucun | ⬜ À faire | |
| 27b | [RGPD et réversibilité](sessions/27b-rgpd-reversibilite.md) | 21, 22 | CLOUD | aucun | ⬜ À faire | |
| 28 | [Parcours bout en bout et version MVP](sessions/28-mvp-bout-en-bout.md) | 26, 27, 27b, H04 | CLOUD puis VPS | comme 26 | ⏸ Bloquée | |

**Porte MVP** : jalon humain **H09** — 3 clients actifs, dont 1 MSSP avec 5 clients finaux.

### Ordre conseillé et parallélisme

Les sessions d'une même vague peuvent tourner en parallèle (chacune sur sa branche, avec sa propre recette).

| Vague | Sessions | Condition |
| --- | --- | --- |
| 0-A | 01 | 00b fusionnée |
| 0-B | 02, 03, 05, 06, 07 | 01 fusionnée |
| 0-C | 04, 08 | 02 et 03 pour 04 ; 02, 05, 06, 07 pour 08 |
| Jalons | H01, H02, H03 puis **H05 (porte G0)** | Maquette 08 disponible pour les entretiens |
| 1-A | 10, puis 11 | H05 levé |
| 1-B | 12, 13 | 11 |
| 1-C | 14, 17, 19 | 12 (et 13 pour 14) |
| 1-D | 15 | 14 |
| 1-E | 16, 18, 20, 22 | 15 (et 17 pour 18, 20, 22) |
| 1-F | 21, 23 | 18, 19, 20 pour 21 ; 22 pour 23 |
| 1-F' | 27b | 21, 22 (peut tourner pendant 1-G) |
| 1-G | 24, 25, 26 | 23 (+ H06 / H07) ; 21 + H07 pour 26 |
| 1-H | 27 | 21, 22, 24, 25 |
| 1-I | 28 | 26, 27, 27b, H04 |
| Jalon | **H09 (porte MVP)** | 28 fusionnée, H08 levé |

## Jalons humains

Tâches **réservées à l'utilisateur**, jamais déléguées à un agent. Détail dans [`docs/JALONS-HUMAINS.md`](docs/JALONS-HUMAINS.md).

| ID | Jalon | Bloque | État |
| --- | --- | --- | --- |
| H01 | Lettre à l'ANSSI sur la licence de réutilisation du ReCyF | Texte intégral dans 02 (par défaut : structure et résumés) ; porte G0 | ⬜ À faire |
| H02 | 15 entretiens (8 RSSI/DSI d'EI, 4 MSSP, 3 collectivités) avec la maquette | Porte G0 | ⬜ À faire (après 08) |
| H03 | Recruter 1 à 2 MSSP partenaires de conception (annuaire ExpertCyber) | Priorités connecteurs, porte G0 | ⬜ À faire |
| H04 | Validation du contenu par un consultant cyber / PACS | 28 (mise en service) | ⬜ À faire (après 02-06) |
| H05 | **Porte G0** : 5 précommandes dont 2 MSSP à J+60, décision de lancer le MVP | 10 et toute la phase 1 | ⬜ À faire |
| H06 | Tenant Entra ID de test + inscription d'application multi-tenant, secrets saisis dans l'environnement cloud | 24 | ⬜ À faire |
| H07 | VPS prêt (accès SSH par clé, Docker, Claude Code), nom de domaine, compte Brevo | 25, 26 | ⬜ À faire |
| H08 | Juridique : SAS, CGU/CGV, contrat RGPD art. 28, contrat MSSP marque blanche, relecture avocat, RC Pro et assurance cyber | Premier client (après 28) | ⬜ À faire |
| H09 | **Porte MVP** : 3 clients actifs dont 1 MSSP avec 5 clients finaux | Phase 2 (V1) | ⬜ À faire |
| H10 | Veille réglementaire : CMP, promulgation, décrets, ReCyF définitif | Nouvelle version de référentiel (session à créer) | En continu |

## Après le MVP (hors de ce plan)

Phase 2 (V1) de l'étude : iTop (reporté du MVP, voir l'arbitrage plus haut), Veeam ou Acronis, 2 EDR, module fournisseurs, aide à la rédaction par IA (clé `MISTRAL_API_KEY`, UE), marque blanche complète (domaine personnalisé), signature et horodatage eIDAS, pentest PASSI. Ces sessions seront planifiées après la porte H09, avec le même processus.
