# Jalons humains

Ces tâches demandent l'utilisateur (relation, signature, décision, engagement commercial ou juridique). **Aucun agent ne les exécute**, ne les simule ni n'envoie de message à des tiers en son nom. Un agent peut seulement préparer un support (trame, liste) si une session le prévoit explicitement.

L'état de chaque jalon est tenu dans [`ROADMAP.md`](../ROADMAP.md#jalons-humains). L'utilisateur le met à jour lui-même.

| ID | Jalon | Quand | Livrable attendu de l'utilisateur | Sessions concernées |
| --- | --- | --- | --- | --- |
| H01 | **Lettre à l'ANSSI** : confirmer la licence de réutilisation du ReCyF dans un logiciel commercial | Semaine 1 | Réponse écrite (ou absence de réponse datée). Tant qu'elle manque : structure et résumés seulement. | 02 (mode texte), porte G0 |
| H02 | **15 entretiens** : 8 RSSI ou DSI d'EI, 4 MSSP, 3 collectivités | S2-S8, avec la maquette (08) | Synthèse des entretiens (besoins, prix acceptables, connecteurs utilisés) déposée dans le dossier du projet | Ajustement des sessions 14-25 |
| H03 | **1 à 2 MSSP partenaires de conception** recrutés (annuaire ExpertCyber) | S2-S8 | Noms (hors dépôt public), connecteurs EDR et sauvegarde réellement utilisés | 24, 25, priorités V1 |
| H04 | **Validation du contenu** par un consultant cyber, idéalement PACS (2 à 5 k€) | Après 02-06 | Liste de corrections sur les exports tableur du référentiel, de l'arbre et des modèles | 28 (aucune mise en service sans validation) |
| H05 | **Porte G0** : 5 précommandes dont 2 via des MSSP à J+60 ; réponse ANSSI connue | Fin S8 | Décision écrite « on lance le MVP » (ou non) | Débloque 10 et toute la phase 1 |
| H06 | **Tenant Entra ID de test** : programme développeur Microsoft 365 ou tenant d'essai ; inscription d'une application multi-tenant ; secrets saisis dans l'environnement `CLOUD-ENTRA` | Avant 24 | Variables `ENTRA_TEST_TENANT_ID`, `ENTRA_TEST_CLIENT_ID`, `ENTRA_TEST_CLIENT_SECRET` présentes | 24 |
| H07 | **VPS et services** : accès SSH par clé, Docker, Claude Code installé ; nom de domaine et DNS ; compte Brevo (SMTP) | Avant 25 et 26 | Fichier `/opt/preuve-nis2/.env` rempli sur le VPS (voir `ENVIRONNEMENTS.md`) | 25, 26, 28 |
| H08 | **Juridique** : SAS, CGU/CGV (obligation de moyens, plafond 12 mois), contrat de sous-traitance RGPD art. 28, contrat type MSSP marque blanche, relecture avocat, RC Pro et assurance cyber | Avant le premier client | Documents signés | Mise en service après 28 |
| H09 | **Porte MVP** : 3 clients actifs, dont 1 MSSP avec 5 clients finaux | Après 28 | Décision de lancer la V1 | Phase 2 |
| H10 | **Veille réglementaire** : CMP, promulgation, décrets, ReCyF définitif, format d'auto-évaluation attendu par l'ANSSI | En continu | Signalement d'une nouvelle version → création d'une session « Nouvelle version du référentiel » | 13, 16 (le moteur absorbe la nouvelle version sans redéploiement) |

## Questions ouvertes de l'étude (à trancher par l'utilisateur)

Elles ne bloquent aucune session mais peuvent modifier le contenu : texte final après la CMP, licence du ReCyF, format d'auto-évaluation attendu, concurrence française, nombre de labellisés ExpertCyber et PACS, priorités des MSSP, surcoût SecNumCloud, accès UGAP.
