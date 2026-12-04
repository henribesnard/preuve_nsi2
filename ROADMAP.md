# Feuille de route — de la phase 0 au MVP

Ce fichier est **la source de vérité et le journal commun** du projet. Il est tenu **sur `main`, au fil de l'eau**, par chaque agent (développement, correction, recette) selon le §5 de [`docs/PROCESSUS.md`](docs/PROCESSUS.md) : il reflète l'état réel du projet quel que soit l'état des branches et des PR. Les PR de session ne le modifient pas.

- **Tableau des sessions** (ci-dessous) : l'état actuel de chaque session.
- **[Journal des passes](#journal-des-passes)** (en fin de fichier) : chaque passe de chaque agent, numérotée et jamais effacée.

## Légende des états

| État | Signification |
| --- | --- |
| ⬜ À faire | Pas commencée |
| 🔵 En cours | Un agent de développement ou de correction travaille (passe en cours) |
| 🟡 En recette | PR prête ; recette à lancer ou en cours |
| 🔴 À corriger | Dernière recette `REFUSÉE` ; une passe de correction est à lancer |
| ✅ Fusionnée | Recette validée puis PR fusionnée par l'agent de recette |
| ⏸ Bloquée | Attend un jalon humain ou un prérequis (voir « Dépend de » et le journal) |

**Prochaine session à lancer** = la première ligne `⬜ À faire` dont toutes les dépendances sont `✅` et tous les jalons `H..` levés. Plusieurs sessions peuvent tourner en parallèle si leurs dépendances le permettent.

## Phase 0 — Contenu préalable et validation (S1-S8 de l'étude)

Objectif : le référentiel, l'arbre d'assujettissement, les modèles et les jeux fictifs existent **en données versionnées**, et une maquette cliquable sert aux entretiens. Aucun code applicatif.

| N° | Session | Dépend de | Environnement | Secrets | État | PR |
| --- | --- | --- | --- | --- | --- | --- |
| 00 | [Planification des sessions](sessions/00-planification.md) | — | CLOUD | aucun | ✅ Fusionnée | #1 |
| 00b | [Rapports de fin de session et démarrage sur poste](sessions/00b-rapports-de-session.md) | 00 | CLOUD | aucun | ✅ Fusionnée | #2 |
| 00c | [ROADMAP journal commun et fusion par la recette](sessions/00c-journal-roadmap.md) | 00b | CLOUD | aucun | ✅ Fusionnée | #4 |
| 01 | [Format du référentiel en données](sessions/01-format-referentiel.md) | 00b | CLOUD | aucun | ✅ Fusionnée | #3 |
| 02 | [Référentiel ReCyF v2.5 en données](sessions/02-referentiel-recyf.md) | 01 | CLOUD-WEB | aucun | ✅ Fusionnée | #8 |
| 03 | [Parcours ANSSI (58 mesures, Cyberdépart)](sessions/03-parcours-anssi.md) | 01 | CLOUD-WEB | aucun | ✅ Fusionnée | #9 |
| 04 | [Correspondances entre référentiels](sessions/04-correspondances.md) | 02, 03 | CLOUD | aucun | ✅ Fusionnée | #10 |
| 05 | [Arbre d'assujettissement](sessions/05-arbre-assujettissement.md) | 01 | CLOUD-WEB | aucun | ✅ Fusionnée | #6 |
| 06 | [Modèles documentaires](sessions/06-modeles-documents.md) | 01 | CLOUD-WEB | aucun | ✅ Fusionnée | #7 |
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

## Journal des passes

Chaque agent ajoute ici, **sur `main`**, une ligne au début de sa passe (résultat « en cours ») et la complète à la fin. Règles : [`docs/PROCESSUS.md`](docs/PROCESSUS.md) §5. Heures en heure de Paris. Le détail de chaque passe est dans son rapport.

Numérotation : `1 — Développement`, `1 — Recette n° 1`, `2 — Correction n° 1`, `2 — Recette n° 2`… Une passe de recette porte le numéro de la passe qu'elle recette. Aucune ligne n'est effacée.

### S-00 — Planification des sessions

| Passe | Date et heure | Type | Agent / env. | Commits / PR | Résultat | Récapitulatif | Rapport |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 2026-12-03 14:30 | Développement | Claude Code / CLOUD | `ef65560`, `3041893`, #1 | Terminée | Plan complet : README, ROADMAP, processus, environnements, architecture, jalons, 56 prompts. | [00-planification.md](rapports/00-planification.md) |
| 1 | 2026-12-03 14:34 | Recette n° 1 | Claude Code / CLOUD | `3041893` | VALIDÉE AVEC RÉSERVES | 5 réserves mineures : iTop, sessions bloquées, session 27 trop grosse, libellés, labels. | [00-planification.recette.md](rapports/00-planification.recette.md) |
| 2 | 2026-12-03 14:36 | Correction n° 1 | Claude Code / CLOUD | `88f50c1` | Terminée | Réserves levées ; session 27 découpée en 27 et 27b. | [00-planification.md](rapports/00-planification.md) |
| 2 | 2026-12-03 14:37 | Recette n° 2 | Claude Code / CLOUD | `88f50c1` | VALIDÉE | Contre-recette complète, aucun défaut. | [00-planification.recette.md](rapports/00-planification.recette.md) |
| — | 2026-12-03 14:37 | Fusion | Agent de recette, sur instruction de l'utilisateur | `6d03fd7`, #1 | Fusionnée | | |

*Passes consignées a posteriori (session 00c).*

### S-00b — Rapports de fin de session et démarrage sur poste

| Passe | Date et heure | Type | Agent / env. | Commits / PR | Résultat | Récapitulatif | Rapport |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 2026-12-03 14:55 | Développement | Claude Code / CLOUD | `0725436`, `29441ce`, #2 | Terminée | Rapports de fin de session poussés, environnement POSTE, `git pull` au démarrage. | [00b-rapports-de-session.md](rapports/00b-rapports-de-session.md) |
| 1 | 2026-12-03 14:57 | Recette n° 1 | Claude Code / CLOUD | `29441ce` | VALIDÉE | Voir le rapport. | [00b-rapports-de-session.recette.md](rapports/00b-rapports-de-session.recette.md) |
| — | 2026-12-03 15:00 | Fusion | Agent de recette, sur décision de l'utilisateur | `31ddd1b`, #2 | Fusionnée | | |

*Passes consignées a posteriori (session 00c).*

### S-01 — Format du référentiel en données

| Passe | Date et heure | Type | Agent / env. | Commits / PR | Résultat | Récapitulatif | Rapport |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 2026-12-03 15:44 | Développement | Claude Code / POSTE | `28f67bf`…`c1bb827`, #3 | Terminée | Schémas JSON, outil `referentiel:valider` / `referentiel:exporter`, exemple fictif 1.0 → 1.1, 6 tests, CI. Le rapport annonçait à tort une CI verte. | [01-format-referentiel.md](rapports/01-format-referentiel.md) |
| 1 | 2026-12-03 17:30 | Recette n° 1 | Claude Code / POSTE | `c1bb827` | REFUSÉE | CI rouge : version pnpm déclarée deux fois (workflow et `packageManager`). Tout le reste conforme. | [01-format-referentiel.recette.md](rapports/01-format-referentiel.recette.md) |
| 2 | 2026-12-03 17:38 | Correction n° 1 | Claude Code / POSTE | `ea7811f` | Terminée | `version: 9` retiré du workflow ; rapport de développement corrigé. | [01-format-referentiel.md](rapports/01-format-referentiel.md) |
| 2 | 2026-12-03 17:45 | Recette n° 2 | Claude Code / POSTE | `ea7811f` | VALIDÉE | CI verte, 6 tests, validation et export OK. Réserve mineure : script `test` à la racine. | [01-format-referentiel.recette.md](rapports/01-format-referentiel.recette.md) |
| — | 2026-12-03 17:54 | Fusion | Agent de recette (00c), sur instruction de l'utilisateur | `08e4c28` (main fusionnée dans la branche, ROADMAP.md et README.md repris de main), `83ff511`, #3 | Fusionnée | Fusion différée : l'ancienne règle la réservait à l'utilisateur. Conflit sur les fichiers de suivi résolu sans toucher au code ; CI verte avant fusion. | |

*Passes consignées a posteriori (session 00c) d'après les commits, les commentaires de la PR #3 et les rapports.*

### S-02 — Référentiel ReCyF v2.5 en données

| Passe | Date et heure | Type | Agent / env. | Commits / PR | Résultat | Récapitulatif | Rapport |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 2026-12-03 21:28 | Développement | Copilot SDK / POSTE | `611dc35`, #5, #8 | Terminée | Les 20 objectifs et 152 mesures sont sur `main` depuis #5, dont le titre et le corps décrivent S-03. Le rapport S-02 et l'échantillon d'étiquettes sont ajoutés dans la PR de suivi #8 ; recette indépendante à lancer. | [02-referentiel-recyf.md](rapports/02-referentiel-recyf.md) |
| 1 | 2026-12-04 07:02 | Recette n° 1 | Mistral Vibe / CLOUD-WEB | `6485be1`, `9acce87`, #8 | VALIDÉE AVEC RÉSERVES | 20 objectifs et 152 mesures conformes au PDF (codes, étiquettes, pages ; complétude vérifiée sur les 20 objectifs, 15 mesures au hasard fidèles) ; aucune copie de 16 mots ; `sources/` hors dépôt. Réserves : divergences 12.6/14.5 à valider par H04. | [02-referentiel-recyf.recette.md](rapports/02-referentiel-recyf.recette.md) |
| — | 2026-12-04 07:02 | Fusion | Agent de recette (Mistral Vibe) | `c796d6c`, #8 | Fusionnée | | |

### S-00c — ROADMAP journal commun et fusion par la recette

| Passe | Date et heure | Type | Agent / env. | Commits / PR | Résultat | Récapitulatif | Rapport |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 2026-12-03 17:50 | Développement | Claude Code / CLOUD | #4 | Terminée | Journal des passes sur `main`, fusion par l'agent de recette, rattrapage des passes de 00, 00b et 01. Exception d'amorçage : cette PR modifie ROADMAP.md elle-même. | [00c-journal-roadmap.md](rapports/00c-journal-roadmap.md) |
| 1 | 2026-12-03 17:51 | Recette n° 1 | Claude Code / CLOUD | `73be2b4` | VALIDÉE AVEC RÉSERVES | Règles cohérentes, journal fidèle. Réserves mineures : prompt 00c sans section de démarrage, liens vers les rapports 01 en attente de #3, inexactitudes de forme du journal (corrigées ici pour les fusions de #1 et #2), conflit à prévoir sur #3. | [00c-journal-roadmap.recette.md](rapports/00c-journal-roadmap.recette.md) |
| — | 2026-12-03 17:53 | Fusion | Agent de recette | `8e44c6b`, #4 | Fusionnée | | |

### S-03 — Parcours ANSSI (58 mesures, Cyberdépart)

| Passe | Date et heure | Type | Agent / env. | Commits / PR | Résultat | Récapitulatif | Rapport |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 2026-12-03 21:30 | Développement | Claude Code / CLOUD-WEB | `0fdf845`, #5 | Terminée | Structures YAML validées (6 modules, 12 étapes), références publiques confirmées. Détail des 58 mesures bloqué par authentification ; en attente d'export par l'utilisateur. | [03-parcours-anssi.md](rapports/03-parcours-anssi.md) |
| 1 | 2026-12-04 05:53 | Recette n° 1 | Mistral Vibe / CLOUD-WEB | `a46a5bc`, #5 | REFUSÉE | Validation schéma rouge (18 erreurs, schéma obsolète non rebasé) et périmètre pollué (fichiers session 06 dans la branche). | [03-parcours-anssi.recette.md](rapports/03-parcours-anssi.recette.md) |
| 2 | 2026-12-04 06:58 | Correction n° 1 | Copilot SDK / POSTE | `b97bad3`, `faf3a80`, `1fa00da`, #9 | Terminée | Schéma EI+EE intégré et fichiers S-06 retirés ; validation locale (13 fichiers, 6 tests) et CI vertes. Le détail reste en attente d'export authentifié. | [03-parcours-anssi.md](rapports/03-parcours-anssi.md) |
| 2 | 2026-12-04 08:11 | Recette n° 2 | Copilot SDK / CLOUD-WEB | `1fa00da`, #9 | en cours | Recette en cours sur le commit de correction 1fa00da. | [03-parcours-anssi.recette.md](rapports/03-parcours-anssi.recette.md) |
| 2 | 2026-12-04 08:15 | Recette n° 2 | Copilot SDK / CLOUD-WEB | `1fa00da`, #9 | VALIDÉE | Validation au schéma OK (13/13), sources précises et datées, chaque élément sourcé, aucun secret. Écart (mesures en tableaux vides) conforme au prompt. Prêt à fusionner. | [03-parcours-anssi.recette.md](rapports/03-parcours-anssi.recette.md) |
| — | 2026-12-04 08:15 | Fusion | Copilot SDK / CLOUD-WEB | `a17cf9d`, #9 | Fusionnée | Squash merge, CI verte, aucun conflit. S-03 et S-04 débloquées. | |

### S-04 — Correspondances entre référentiels

| Passe | Date et heure | Type | Agent / env. | Commits / PR | Résultat | Récapitulatif | Rapport |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 2026-12-04 18:38 | Développement | Mistral Vibe / POSTE | `489c9e7`, `e8d40c9`, `0e6cc18`, #10 | Terminée | Variante de test fictive recyf-2.5-test + table recyf-2.5↔recyf-2.5-test (renommage, fusion, scission, ajout, suppression) + script de couverture (`pnpm referentiel:couverture`) + NOTES ; validation verte (20 fichiers), 22 tests OK. Tables vers parcours ANSSI / Cyberdépart non produites : les 58 mesures du parcours ne sont pas en données (export authentifié non fourni depuis S-03), rien d'inventé. | [04-correspondances.md](rapports/04-correspondances.md) |
| 1 | 2026-12-04 20:11 | Recette n° 1 | Mistral Vibe / POSTE | `0e6cc18`, `28ca085`, #10 | VALIDÉE AVEC RÉSERVES | Tous les critères bloquants passent : validation verte (20 fichiers), 22/22 tests, CI verte, couverture recalculée identique à NOTES.md, 9/9 liens existants plausibles, variante fictive couvrant les 5 cas. Réserves : tables parcours ANSSI / Cyberdépart non produites (export authentifié manquant depuis S-03, H01), 15 liens demandés mais 9 seulement existants. | [04-correspondances.recette.md](rapports/04-correspondances.recette.md) |
| — | 2026-12-04 20:16 | Fusion | Agent de recette (Mistral Vibe) | `cd81c7d`, #10 | Fusionnée | Squash merge, CI verte sur `0e6cc18` et `28ca085`, aucun conflit. Aucune session débloquée (13 dépend aussi de 11, non fusionnée). | |

### S-05 — Arbre d'assujettissement NIS2

| Passe | Date et heure | Type | Agent / env. | Commits / PR | Résultat | Récapitulatif | Rapport |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 2026-12-03 21:40 | Développement | Copilot SDK / CLOUD-WEB | `901b020`, #6 | Terminée | Arbre (10Q + 14R), 27 cas tests, mentions, preenregistrement, NOTES, évaluateur. Structure OK ; évaluateur à corriger (encodage UTF-8). Passe 2 en correction. | [05-arbre-assujettissement.md](rapports/05-arbre-assujettissement.md) |
| 1 | 2026-12-04 05:52 | Recette n° 1 | Mistral Vibe / POSTE | `901b020`, #6 | REFUSÉE | Cas-tests 4/27 et non exécutés en CI ; 18 secteurs d'annexes I/II non conformes (11+7 EUR-Lex) ; seuil bilan PME 50 M€ au lieu de 43 M€ ; 4/5 cas supplémentaires échouent. | [05-arbre-assujettissement.recette.md](rapports/05-arbre-assujettissement.recette.md) |
| 2 | 2026-12-04 07:12 | Correction n° 1 | Copilot SDK / POSTE | `f17c937`, #6 | Terminée | Parser JS réécrire (clés string non-quotées) ; ajout test vitest evaluator.test.ts (27/27 en CI) ; secteurs augmentés 36 choix (11+7 conformes EUR-Lex) ; seuil bilan 50→43 M€ ; réordonnage règles ; cas ct-010 et ct-019 fixés. | [05-arbre-assujettissement.md](rapports/05-arbre-assujettissement.md) |
| 2 | 2026-12-04 06:31 | Recette n° 2 | Mistral Vibe / POSTE | `fdd8bc6`, #6 | REFUSÉE | Défaut bloquant : 4 des 18 secteurs des annexes I/II absents des choix (espace, gestion des services TIC B2B, déchets, recherche ; 11+7 EUR-Lex) et NOTES.md toujours à « 5/13 ». Corrigés : cas-tests 27/27 verts et en CI, seuil bilan PME 43 M€, 5/5 cas supplémentaires. | [05-arbre-assujettissement.recette.md](rapports/05-arbre-assujettissement.recette.md) |
| 3 | 2026-12-04 07:46 | Correction n° 2 | Copilot SDK / POSTE | `d8d229c`, #6 | Terminée | 4 secteurs manquants ajoutés (Espace, Gestion des services TIC B2B, Gestion des déchets, Organismes de recherche avec sous-secteurs) ; NOTES.md 11/7 ; arbre.yaml r-groupe-important-seuil marquée a_confirmer_apres_cmp true ; pnpm test ajouté à la racine ; preenregistrement.yaml statuts normalisés. 27/27 cas-tests verts, vitest 7/7, validation OK. | [rapports/05-arbre-assujettissement.md](rapports/05-arbre-assujettissement.md) |
| 3 | 2026-12-04 07:50 | Mise à jour rapport | Copilot SDK / POSTE | `540cb5b`, #6 | Terminée | Rapport passe 1 + correction n° 1 + correction n° 2 intégrés en un seul document ; table des passes, résultats test 27/27 verts confirmés. Prêt recette n° 3. | [rapports/05-arbre-assujettissement.md](rapports/05-arbre-assujettissement.md) |
| 3 | 2026-12-04 08:55 | Recette n° 3 | Mistral Vibe / POSTE | `540cb5b`, #6 | VALIDÉE AVEC RÉSERVES | Tous les critères bloquants passent : cas-tests 27/27 verts et en CI, 18 secteurs conformes EUR-Lex (11+7), seuils PME 43 M€ conformes Rec. 2003/361/CE, 5/5 cas supplémentaires cohérents. Réserves mineures : essais négatifs (concluent non_concerne/EI au lieu de « à approfondir »), règle `r-ei-prestataire-essentiel` morte (opérateur `IN`), corps de PR obsolète. | [05-arbre-assujettissement.recette.md](rapports/05-arbre-assujettissement.recette.md) |
| — | 2026-12-04 09:00 | Fusion | Agent de recette (Mistral Vibe) | `f46b6ec`, #6 | Fusionnée | Squash, CI verte sur `540cb5b` et sur la tête `e3e9dd7`, aucun conflit. | |


### S-06 — Modèles documentaires

| Passe | Date et heure | Type | Agent / env. | Commits / PR | Résultat | Récapitulatif | Rapport |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 2026-12-03 21:47 | Développement | Copilot SDK / CLOUD-WEB | `eabc171`, #7 | Terminée | 7 YAML métadonnées, 4 Markdown gabarits, 2 docs + clauses, 11 tests (validation schéma + cohérence variable). Tous critères acceptation atteints (NIS2 art. 23 couverts, disclaimers, clauses marquées avocat). | [06-modeles-documents.md](rapports/06-modeles-documents.md) |
| 1 | 2026-12-04 06:56 | Recette n° 1 | Mistral Vibe / CLOUD-WEB | `e2bd46b`, #7 | REFUSÉE | Trois défauts bloquants : champ « impact transfrontalier » manquant dans le rapport final 1 mois (art. 23(4)(d)(iv)), critère « disruption > 15 minutes » inexistant dans le règlement 2024/2690, et périmètre de la PR pollué par des fichiers de la session 05. | [06-modeles-documents.recette.md](rapports/06-modeles-documents.recette.md) |
| 2 | 2026-12-04 13:35 | Correction n° 1 | Copilot SDK / POSTE | `9c3b61c`, #7 | Terminée | Art. 23 §4(d)(iv) ajouté au rapport final ; critère disruption aligné sur Reg. 2024/2690 réels (30 min DNS, 1 h MSP/services numériques, 1 h/semaine services de confiance) ; branche recréée propre (seuls fichiers S-06). | [06-modeles-documents.md](rapports/06-modeles-documents.md) |
| 2 | 2026-12-04 17:12 | Recette n° 2 | Mistral Vibe / CLOUD-WEB | `9c3b61c`, #7 | en cours | Recette n° 2 en cours sur le commit de correction 9c3b61c (CI verte). | [06-modeles-documents.recette.md](rapports/06-modeles-documents.recette.md) |
| 2 | 2026-12-04 17:20 | Recette n° 2 | Mistral Vibe / CLOUD-WEB | `9c3b61c`, `96c604f`, #7 | VALIDÉE AVEC RÉSERVES | 7/7 critères bloquants OK, tests 18/18, CI verte ; les 3 défauts bloquants de la recette n° 1 corrigés (art. 23 §4(d)(iv), seuils Reg. 2024/2690, périmètre propre). Réserves mineures : test variables unidirectionnel, « non vérifié » hors corps de PR, art. 10(a) 30 min non repris. | [06-modeles-documents.recette.md](rapports/06-modeles-documents.recette.md) |
| — | 2026-12-04 17:20 | Fusion | Agent de recette (Mistral Vibe) | `ead7b4e`, #7 | Fusionnée | Squash, CI verte sur `9c3b61c` et `96c604f`, aucun conflit. | |
