# Preuve NIS2 — Étude avant développement

Dec 3, 2026 · @hounwanou

## Verdict avant développement

**Faisable par une petite équipe, à condition d'accepter un cadre encore mouvant.** Score de 3,15/5 dans le rapport, ce qui classe l'idée « à surveiller ».

Le produit est techniquement simple : un CRUD riche, un moteur de référentiel, un coffre de preuves et des connecteurs. Les vraies difficultés ne sont pas techniques :

1. **Le cadre n'est pas stabilisé.**
   - Loi Résilience votée par l'Assemblée le 17/11/2026 ; la CMP n'est pas encore réunie à notre connaissance.
   - Décrets attendus à l'été 2027 au mieux.
   - Le ReCyF reste un document de travail (v2.5).
2. **L'ANSSI propose un parcours gratuit** (58 mesures et Cyberdépart, 23/11/2026) qui couvre le niveau d'entrée.
3. **La distribution dépend des MSSP**, et les partenariats prennent du temps.

**Conditions pour lancer le développement :**

- 5 précommandes, dont 2 via des MSSP, à J+60 (critère du rapport) ;
- confirmation écrite de l'ANSSI sur la licence de réutilisation du ReCyF ;
- un moteur de référentiel versionné dès le premier jour.

*Méthode : recherche par WebSearch uniquement. WebFetch est bloqué dans cet environnement, donc aucun texte (loi adoptée, PDF du ReCyF) n'a été lu en entier. Les faits marqués « non vérifié » ou « (estimation) » sont à confirmer.*

## Cadre réglementaire au 3/12/2026

**Procédure**

| Étape | Date | Point clé |
| --- | --- | --- |
| Sénat, 1re lecture | Mars 2025 | Ajout de l'art. 16 bis (pas de portes dérobées dans le chiffrement) ; collectivités dispensées de sanctions financières |
| Assemblée, vote solennel | 17/11/2026 (464 voix contre 64) | Plus de 150 amendements, art. 16 bis supprimé, refus de classer tous les éditeurs de logiciels comme entités essentielles, préférence pour les prestataires qualifiés ANSSI implantés en France |
| Transmission au Sénat | 24/11/2026 | — |
| CMP | Non annoncée (non vérifié) | Points de friction : guichet unique ANSSI, ajouts de l'Assemblée |
| CJUE | Saisie le 8/07/2026 pour retard de transposition | Pression pour conclure vite |
| Promulgation, puis décrets | Fin 2026 ou début 2027, décrets à l'été 2027 au mieux (projection d'un blog spécialisé) | Aucun calendrier officiel |

**Ce que la loi doit reprendre de la directive 2022/2555**

- **Entités** : passage de 7 à 18 secteurs, soit 15 000 à 20 000 entités, dont environ 1 500 collectivités. Une entité importante (EI) a au moins 50 salariés, ou un chiffre d'affaires et un bilan supérieurs à 10 M€.
- **Gestion des risques** : 10 mesures (art. 21 de la directive), déclinées par le **ReCyF**.
- **Dirigeants** : ils approuvent les mesures, sont responsables et doivent être formés. La rédaction française finale n'a pas été vérifiée.
- **Incidents importants** : alerte sous 24 h, notification sous 72 h, rapport final sous 1 mois. Des seuils chiffrés (règlement 2024/2690) existent seulement pour les fournisseurs numériques, **dont les MSSP**.
- **Enregistrement** : pré-enregistrement ouvert depuis le 24/11/2025. Il deviendra obligatoire après la loi.
- **Sanctions** : jusqu'à 7 M€ ou 1,4 % du CA pour une EI, et 10 M€ ou 2 % pour une EE. Les collectivités en sont dispensées dans la version du Sénat ; le maintien après la CMP n'est pas vérifié.
- **Délai** : l'ANSSI envisage une conformité complète fin 2028 (piste non officielle, 10/2026).

**ReCyF v2.5 (17/03/2026)**

- 20 objectifs : les objectifs 1 à 15 visent les EI et les EE, les objectifs 16 à 20 les EE seulement.
- Chaque objectif comporte une exigence et des « moyens acceptables de conformité » étiquetés EI ou EE.
- Format PDF, aucun tableur officiel trouvé. Licence non vérifiée.
- Version définitive attendue seulement après la transposition et une consultation.

**Parcours ANSSI gratuit (MesServicesCyber)**

- 58 mesures en 6 modules, plus 12 étapes « Cyberdépart » pour les moins matures.
- **Pas d'API publique** pour l'enregistrement ni pour la notification d'incident. Notification au CERT-FR par formulaire, au 3218 ou par e-mail.

## Périmètre fonctionnel

| Module | MVP | Ce qu'il fait | Point d'attention |
| --- | --- | --- | --- |
| **1. Suis-je concerné ?** | Oui | Questionnaire (secteur, taille, filiales) qui conclut EI, EE ou non concerné, avec les critères cités. Il prépare les données du pré-enregistrement à copier dans MesServicesCyber. | Présenté comme une **auto-évaluation**, pas un avis juridique (loi de 1971). C'est le meilleur produit d'appel : en Allemagne, le faible taux d'enregistrement vient de l'incertitude sur l'assujettissement. |
| **2. Plan de mesures ReCyF** | Oui | Les objectifs du ReCyF filtrés EI ou EE ; statut, responsable et échéance par mesure ; correspondance avec les 58 mesures du parcours ANSSI. | Référentiel versionné (v2.4, v2.5, définitive) avec migration des statuts d'une version à l'autre. |
| **3. Coffre de preuves** | Oui | Pièces jointes, captures et exports liés à une mesure, avec date de validité et relance avant expiration. Journal horodaté inaltérable. | La preuve manuelle avec pièce jointe doit rester valable : beaucoup de PME n'ont pas d'outillage. |
| **4. Collecte automatique** | Partiel | 4 ou 5 preuves fortes : MFA et comptes à privilèges (Entra ID), inventaire (GLPI, iTop), sauvegardes (Veeam, Acronis). | Réduit l'effort de saisie, première cause d'abandon. |
| **5. Registre des incidents** | Oui | Qualification (important ou non), compte à rebours 24 h / 72 h / 1 mois, brouillons calqués sur le formulaire CERT-FR. | **N'envoie rien** : le client notifie lui-même. |
| **6. Fournisseurs** | V1 | Inventaire des fournisseurs critiques, questionnaires, clauses types. | La chaîne d'approvisionnement est un objectif du ReCyF. |
| **7. Rapport pour la direction** | Oui | PDF signé et horodaté : avancement par objectif, risques, décisions à prendre, attestation de formation des dirigeants. | Utile pour l'obligation d'approbation par la direction. |
| **8. Console MSSP** | Oui | Multi-clients, marque blanche (domaine, logo, PDF), modèles partagés, tableau de bord du portefeuille. | Cœur du canal de distribution. |
| 9. Aide à la rédaction par IA | V1 | Brouillons de politiques (PSSI, gestion de crise), relus par un humain. | Ne pas présenter comme une validation. |

## Modèle de données

**Entités principales**

- **Tenant** : le MSSP ou un client direct. Il contient des **Organisations** clientes.
- **Organisation** : SIREN, secteurs, taille, statut (EI, EE, non concerné), date de l'évaluation et version des critères.
- **Référentiel** : par exemple `ReCyF 2.5`. Il contient des **Objectifs** (n°, titre, applicable EI/EE), qui contiennent des **Mesures** (moyens acceptables de conformité, étiquette EI/EE, texte).
- **Correspondance** : de mesure à mesure, entre référentiels (ReCyF ↔ parcours ANSSI ↔ ISO 27001 ↔ Guide d'hygiène). Maintenue en interne, car aucune table officielle n'existe.
- **ÉvaluationMesure** : organisation, mesure, statut (non commencé, en cours, conforme, non applicable avec justification), responsable, échéance, commentaire.
- **Preuve** : fichier ou lien, source (manuelle ou connecteur), date de collecte, date de validité, empreinte SHA-256, horodatage. Une preuve peut servir à plusieurs mesures.
- **Actif** : importé de la CMDB (serveurs, applications, comptes à privilèges), rattaché aux mesures.
- **Incident** : dates de détection, de qualification, de l'alerte 24 h, de la notification 72 h et du rapport final ; critères d'importance ; liens vers les brouillons.
- **Fournisseur** : criticité, questionnaire, clauses, échéances.
- **Journal d'audit** : toutes les actions, en ajout seul.

**Règles de conception**

- **Versionner les référentiels** : une organisation est évaluée sur une version précise. La migration vers une nouvelle version propose les correspondances et conserve l'historique.
- **Pas de suppression physique des preuves** : archivage, pour garder un historique opposable lors d'un contrôle.
- **Isolation par tenant** stricte : identifiant de tenant sur chaque table, contrôlé par la sécurité au niveau des lignes de Postgres.
- **Correspondances OSCAL** en option, en export : aucun catalogue OSCAL NIS2 ou ReCyF n'existe, ce qui peut devenir un petit différenciateur auprès des grands comptes.

## Architecture technique

| Couche | Choix recommandé | Raison |
| --- | --- | --- |
| Front et back | Next.js (TypeScript), API REST | Une seule base de code pour une petite équipe |
| Base de données | PostgreSQL, avec sécurité au niveau des lignes par tenant | Isolation multi-clients, maturité |
| Stockage des preuves | Stockage objet S3 compatible, chiffré par tenant, versionné, verrou d'objet (WORM) | Preuves inaltérables |
| Identité | Keycloak : MFA obligatoire, SSO Entra ID et Google, rôles MSSP, client et auditeur | Exigence de base des acheteurs cyber |
| Connecteurs | Workers planifiés (file de jobs), un module par source, identifiants dans un coffre de secrets | Ajout de connecteurs sans toucher au cœur |
| Génération de documents | PDF côté serveur, signature et horodatage qualifié (eIDAS) en option | Rapport opposable |
| IA (V1) | Mistral via API UE, ou modèle open source hébergé | Données sensibles : rester en Europe |
| Hébergement | OVHcloud ou Scaleway (région France), infrastructure décrite en code, portable | Option **SecNumCloud** en V2 pour collectivités et clients sensibles (OVHcloud, Cloud Temple, Numspot qualifiés ; surcoût estimé ×1,5 à ×3) |

**Flux principal**

1. L'organisation importe ses actifs : connecteur ou CSV.
2. Elle évalue son assujettissement, puis le plan de mesures filtré EI ou EE est généré.
3. Les preuves arrivent automatiquement ou manuellement et sont rattachées aux mesures.
4. Les tableaux de bord et le rapport pour la direction sont produits.
5. Le MSSP suit tous ses clients depuis sa console.

**Sécurité de l'outil** : c'est une cible de choix, car il concentre la cartographie et les vulnérabilités de ses clients. À prévoir :

- pentest annuel par un prestataire PASSI ;
- certification ISO 27001 en 12 à 18 mois (20 à 80 k€ la première année, 6 à 12 mois de préparation) ;
- clés de chiffrement par tenant ;
- journalisation centralisée.

## Intégrations

| Source | API | Priorité | Preuves récupérées |
| --- | --- | --- | --- |
| **GLPI** (très répandu dans les PME et les collectivités) | API v2 avec GLPI 11 (OAuth2), API v1 toujours disponible | **MVP 1** | Inventaire, logiciels, contrats |
| **iTop** (Combodo, éditeur français) | REST/JSON `/webservices/rest.php` | **MVP 2** | CMDB, relations entre actifs |
| **Entra ID** (Microsoft Graph) | Graph, consentement administrateur multi-tenant | **MVP** | MFA, comptes à privilèges, accès conditionnel : preuves fortes |
| **Import CSV / XLSX générique** | — | **MVP** | Tout le reste |
| Veeam, Acronis Cyber Protect Cloud | REST, API orientées MSP | V1 | Sauvegardes réussies, tests de restauration |
| EDR (Defender, HarfangLab, SentinelOne, CrowdStrike) | REST | V1, 2 connecteurs choisis avec les MSSP partenaires | Couverture du parc, état des agents |
| Scanners (Tenable, Qualys, Cyberwatch) | REST | V1, CSV dans le MVP | Vulnérabilités critiques ouvertes |
| AD sur site | LDAP via un agent | V1.5 | Comptes, groupes |
| ServiceNow | Table API | V2 (ETI et grands comptes) | CMDB |
| OCS Inventory | REST en lecture | Via GLPI ou iTop | — |
| **MesServicesCyber, CERT-FR** | **Aucune API** | — | Exports prêts à copier, brouillons au format du formulaire |

**Leçon belge** : CyFun a fonctionné parce que le référentiel était unique et outillé, avec une vérification par des tiers. L'outil doit produire **exactement le format d'auto-évaluation** que l'ANSSI attendra.

## Juridique

- **Consultation juridique (loi de 1971).** Le risque apparaît si l'outil rend un avis personnalisé et autosuffisant (« vous êtes EI, voici vos obligations »). L'exercice illégal est puni de 1 an d'emprisonnement et 15 000 € d'amende (à vérifier). Parades :
  - parler d'auto-évaluation fondée sur les critères publics ;
  - mentionner « information, pas un avis juridique » ;
  - renvoyer vers MesServicesCyber ;
  - s'appuyer sur un avocat partenaire pour les cas limites (groupes, secteurs ambigus) ;
  - ne jamais facturer un « avis ».
- **Responsabilité.**
  - Obligation de moyens, sans garantie de conformité ni « certification ».
  - Plafond égal à 12 mois d'abonnement.
  - Exclusion des sanctions administratives infligées au client.
  - Le client reste seul responsable de sa notification d'incident.
  - Attention : la directive 2024/2853 fait du logiciel un produit soumis à la responsabilité du fait des produits défectueux pour ce qui est mis sur le marché après le 09/12/2026.
- **RGPD.** L'éditeur est sous-traitant (art. 28). En marque blanche, la chaîne va du client au MSSP (sous-traitant) puis à l'éditeur (sous-traitant ultérieur). À prévoir :
  - un contrat de sous-traitance ;
  - une minimisation des imports d'annuaire ;
  - des durées de conservation paramétrables.
- **PACS** (référentiel v2.0, 05/2026). Seul un prestataire peut être qualifié PACS, pas un logiciel. Des MSSP partenaires qualifiés PACS renforcent la crédibilité du dossier, surtout si la préférence pour les prestataires qualifiés survit à la CMP.
- **Contrat type avec les MSSP en marque blanche :**
  - licence de revente et de marque ;
  - répartition du support de niveau 1 et de niveau 2 ;
  - réversibilité des dossiers si le client final change de MSSP ;
  - propriété des modèles ajoutés par le MSSP ;
  - interdiction de parler de « certification ANSSI » ;
  - sous-traitance RGPD en cascade ;
  - notification d'incident de l'éditeur sous 24 h (le MSSP est lui-même assujetti NIS2) ;
  - droit d'audit ;
  - non-sollicitation des clients finaux.

## Économie et canal MSSP

**Comment les MSSP facturent déjà NIS2**

- RSSI externalisé : 1 500 à 6 000 € HT par mois.
- Forfait conformité NIS2 ou ISO pour une PME de 50 à 200 salariés : 2 500 à 4 000 € par mois (source commerciale isolée).
- Audit ou analyse d'écarts : 5 à 15 k€ (estimation).

**Prix proposés**

| Offre | Prix (estimation) | Pour qui |
| --- | --- | --- |
| Direct « Départ » | 150 à 250 € HT par mois | PME ou collectivité autonome ; prend le relais de Cyberdépart |
| Direct « Conformité » | 400 à 600 € HT par mois | EI avec connecteurs et rapport pour la direction |
| MSSP, par client final | 150 à 400 € par mois, dégressif | Moins de 10 à 15 % du forfait que le MSSP facture à son client |

Repères de concurrence (rapport) : Copla 3,5 k€, Conformio 145 €/mois, Reglyze 490 €/an.

**Unit economics (estimation)**

- Coût d'hébergement : moins de 10 € par client et par mois, donc une marge brute supérieure à 85 %.
- Le coût dominant est le support et la mise à jour du référentiel.
- Exemple : 10 MSSP à 15 clients finaux chacun, à 250 €, font environ 450 k€ d'ARR.

**Viviers de distributeurs**

- Labellisés **ExpertCyber** (Cybermalveillance.gouv.fr) : 50 au lancement en 2021, nombre actuel à vérifier dans l'annuaire.
- ESN et MSP régionaux.
- Prescripteurs (pas revendeurs) : les **CSIRT régionaux**, environ 15, toutes les régions étant désormais couvertes, et les Campus Cyber.
- Collectivités : UGAP et centrales d'achat régionales.

**Traction ailleurs en Europe**

- Secfix : 12 M$ (02/2026).
- Formalize : 30 M€ (10/2025).
- Aucun éditeur NIS2 centré sur les MSP et financé n'a été trouvé, ce qui laisse un espace ouvert, mais sans preuve de traction.
- Concurrence française probable mais non vérifiée : Egerie, Tenacy, Leto, et les outils des éditeurs MSP (Acronis, Kaseya).

## Freins et parades

| # | Frein | Parade |
| --- | --- | --- |
| 1 | **Cadre non stabilisé** : CMP, décrets à l'été 2027, ReCyF non définitif | Référentiel versionné et paramétrable sans redéploiement (leçon italienne : l'ACN a modifié ses règles plusieurs fois). Positionnement « préparation ». Mises à jour incluses dans l'abonnement. |
| 2 | **Parcours ANSSI gratuit** | Compléter plutôt qu'affronter : preuves, suivi dans le temps, vue multi-clients, rapport pour la direction. Même vocabulaire que l'ANSSI. Import de la progression. |
| 3 | **Pas d'API ANSSI** | Formulaires pré-remplis, compte à rebours d'incident, modèles au format CERT-FR |
| 4 | **Requalification en conseil juridique** | Auto-évaluation, mentions explicites, avocat partenaire |
| 5 | **Sécurité de l'outil**, cible de choix | Hébergement en France, chiffrement par tenant, MFA et SSO, pentest PASSI, ISO 27001, option SecNumCloud |
| 6 | **Dépendance aux MSSP** et cycle de partenariat long | Vraie marque blanche, prix par client final, recrutement via ExpertCyber, programme de certification des partenaires |
| 7 | **SI hétérogène et CMDB sale** | Import tolérant, priorité à GLPI, iTop et Entra ID, mode déclaratif guidé |
| 8 | **Faible maturité et petits budgets**, surtout dans les collectivités sans sanction | Offre d'entrée calquée sur Cyberdépart, argumentaire sur le fonds de soutien, rapport pour les élus |
| 9 | **Effort de saisie** qui fait abandonner l'outil | Collecte automatique de 4 ou 5 preuves fortes, relances, aide à la rédaction par IA |
| 10 | **Attentisme** : les clients attendent la loi, puis l'échéance de fin 2028 | Vendre dès maintenant sur les clauses imposées aux fournisseurs par les EE et les assureurs cyber, sur la préparation ISO 27001 et sur la passerelle vers DORA. Campagne MSSP prête pour le jour de la promulgation. |

## Plan de développement

| Phase | Durée | Contenu | Porte de passage |
| --- | --- | --- | --- |
| 0. Validation | S1-S8 | 15 entretiens (8 RSSI ou DSI d'EI, 4 MSSP, 3 collectivités). Maquette cliquable. Lettre à l'ANSSI sur la licence du ReCyF. | **5 précommandes dont 2 via des MSSP à J+60** |
| 1. MVP | S9-S20 | Assujettissement, plan ReCyF versionné, coffre de preuves, registre d'incidents, rapport pour la direction, console MSSP, import CSV, Entra ID et GLPI | 3 clients actifs, dont 1 MSSP avec 5 clients finaux |
| 2. V1 | S21-S36 | iTop, Veeam ou Acronis, 2 EDR, fournisseurs, aide IA, marque blanche complète, pentest PASSI | 10 MSSP signés ; démarrage de l'ISO 27001 |
| 3. Industrialisation | Après la promulgation et les décrets | Alignement sur le référentiel définitif, option SecNumCloud, ServiceNow et AD | Taux de renouvellement > 90 % |

**Équipe minimale :** un développeur full-stack senior, plus le fondateur sur le produit, le référentiel et les ventes. Un consultant cyber ou PACS à temps partiel valide le contenu.

**Budget MVP (estimation) :** 60 à 100 k€, dont environ 15 k€ de juridique et sécurité.

## Prérequis avant le démarrage du MVP

Il n'y a pas de téléphonie. Le MVP est une application web multi-clients : le VPS disponible suffit pour le développement et les démonstrations. La mise en production demande un hébergement plus robuste.

**1. Services et abonnements à prévoir**

| Poste | Choix | Coût (estimation) | À vérifier avant de coder |
| --- | --- | --- | --- |
| Développement et démo | VPS existant : Docker, Postgres, Keycloak, MinIO (stockage compatible S3) | 0 € | Sauvegardes, accès SSH par clé, TLS |
| Nom de domaine + messagerie | Domaine, Let's Encrypt, adresse e-mail professionnelle | Environ 10 €/an + 0 à 6 €/mois | — |
| E-mails transactionnels (relances, alertes d'incident) | Offre gratuite de Brevo | 0 € | — |
| **Production (pour les premiers clients)** | OVHcloud ou Scaleway, région France : Postgres managé, stockage objet avec verrouillage WORM, sauvegardes | 30 à 80 €/mois | Verrouillage objet disponible, chiffrement, région France |
| Tenant de test Entra ID | Programme développeur Microsoft 365 (accès soumis à conditions) ou tenant d'essai | 0 € | Possibilité de créer une application multi-tenant avec consentement administrateur (Graph : méthodes d'authentification, rôles) |
| GLPI 11 et iTop | Instances de test en Docker sur le VPS | 0 € (open source) | API GLPI v2 en OAuth2, API REST d'iTop avec un profil « REST Services User » |
| Aide à la rédaction par IA (V1, optionnelle) | API Mistral existante | Inclus | Hébergement dans l'UE, aucune donnée client dans les prompts au stade MVP |
| Horodatage et signature des PDF (optionnel) | Prestataire eIDAS | Report en V1 | — |

**Total : environ 0 à 15 € par mois pendant le développement, puis 30 à 80 € par mois dès les premiers clients.**

**2. Contenu à préparer (le vrai travail préalable)**

- **Référentiel en données.** Transcrire le ReCyF v2.5 (20 objectifs, mesures étiquetées EI ou EE) et le parcours ANSSI (58 mesures, 12 étapes Cyberdépart) dans un tableur versionné, avec la table de correspondance. Compter 1 à 2 semaines (estimation).
- **Lettre à l'ANSSI** pour confirmer la licence de réutilisation du ReCyF dans un logiciel commercial. Sans réponse, ne reprendre que la structure et des résumés.
- **Arbre d'assujettissement** : secteurs des annexes I et II, seuils de taille, cas des groupes et des collectivités. Avec les mentions « auto-évaluation, pas un avis juridique ».
- **Modèles** : registre d'incident, brouillons de notification aux formats 24 h, 72 h et 1 mois, rapport pour la direction, questionnaire fournisseur.
- **Jeux de données fictifs** : 2 organisations types (une PME industrielle EI, une communauté de communes) avec leur inventaire CSV.
- **Maquette cliquable** pour les entretiens.

**3. Validation commerciale et partenaires**

- 15 entretiens : 8 RSSI ou DSI d'EI, 4 MSSP, 3 collectivités.
- **Objectif : 5 précommandes, dont 2 via des MSSP, à J+60.**
- 1 à 2 **MSSP partenaires de conception**, à recruter dans l'annuaire ExpertCyber. Ils indiquent quels connecteurs EDR et sauvegarde ils utilisent vraiment.
- 1 consultant cyber, idéalement qualifié PACS, à temps partiel pour valider le contenu (estimation : 2 à 5 k€).

**4. Juridique et sécurité, avant le premier client**

- Une structure juridique (SAS) pour facturer et signer avec les MSSP.
- Des CGU et CGV : obligation de moyens, aucune garantie de conformité, plafond de responsabilité.
- Un contrat de sous-traitance RGPD (art. 28) et un contrat type de marque blanche MSSP.
- Une relecture par un avocat (estimation : 1 à 3 k€).
- Une RC Pro et une assurance cyber.
- La sécurité de base dès le premier jour : MFA obligatoire, isolation par tenant (sécurité au niveau des lignes dans Postgres), chiffrement des preuves, gestion des secrets, journal d'audit.
- Pentest PASSI et ISO 27001 plus tard, en V1.

## Questions ouvertes à trancher avant de coder

1. **Texte final après la CMP** : régime EI/EE, formation et responsabilité des dirigeants, plafonds de sanction, dispense des collectivités, préférence pour les prestataires qualifiés.
2. **Licence du ReCyF** : peut-on reprendre le texte intégral dans un logiciel commercial ? Faut-il une confirmation écrite de l'ANSSI ?
3. **Format d'auto-évaluation** que l'ANSSI attendra lors des contrôles, et existence d'un futur tableur officiel.
4. **Concurrence française directe** : Egerie, Tenacy, Leto, outils MSP. Que vendent-ils aux EI, et à quel prix ?
5. **Nombre réel** de labellisés ExpertCyber et de PACS qualifiés.
6. **Priorités des MSSP** : quels connecteurs EDR et sauvegarde utilisent-ils vraiment ?
7. **Surcoût SecNumCloud** : demander un devis à OVHcloud et à Cloud Temple.
8. **Acheteurs publics** : un référencement UGAP est-il accessible à une jeune entreprise ?

## Sources (consultées le 03/12/2026, par extraits WebSearch)

**Loi Résilience et ANSSI**

- Vote de l'Assemblée : https://www.solutions-numeriques.com/loi-resilience-lassemblee-adopte-nis2-par-464-voix-contre-64/
- Réécriture du texte : https://www.journaldunet.com/cybersecurite/1557881-nis2-l-assemblee-adopte-enfin-la-transposition-et-la-reecrit-contre-l-avis-du-gouvernement/
- Art. 16 bis : https://www.leto.legal/news/nis-2-loi-resilience-assemblee-article-16-bis-supprime-vote-17-novembre-2026
- Calendrier : https://www.pilote-nis2.fr/guides/loi-resilience-nis2-france
- ReCyF v2.5 : https://messervices.cyber.gouv.fr/documents-ressources/20260317\_NIS\_V2\_ReCyF\_v2.5.pdf
- Parcours ANSSI : https://www.leto.legal/news/anssi-nis-2-parcours-accompagnement-gratuit-recyf-cyberdepart-2026
- Objectif fin 2028 : https://www.leto.legal/news/anssi-nis-2-conformite-complete-fin-2028-strubel-2026
- MesServicesCyber NIS2 : https://messervices.cyber.gouv.fr/nis2
- Collectivités : https://www.banquedesterritoires.fr/cybersecurite-le-senat-inscrit-laccompagnement-des-collectivites-dans-le-texte
- Règlement 2024/2690 : https://eur-lex.europa.eu/eli/reg\_impl/2024/2690/oj

**Intégrations et sécurité**

- API GLPI v2 : https://help.glpi-project.org/documentation/fr/modules/configuration/general/api/restful-api-v2
- SecNumCloud : https://cyber.gouv.fr/secnumcloud
- Mapping OSCAL : https://pages.nist.gov/OSCAL/learn/concepts/layer/control/mapping

**Juridique**

- PACS : https://cyber.gouv.fr/actualites/mise-a-jour-du-referentiel-pacs/
- CNB, exercice du droit : https://cnb.avocat.fr/medias/vademecum---l-exercice-du-droit-v6---2026-6af1de8ce28015.68390124.pdf

**Marché et retours d'expérience**

- MSSP : https://ayinedjimi-consultants.fr/articles/rssi-externalise-pme-france-missions-tarifs-choix
- CSIRT régionaux : https://www.banquedesterritoires.fr/toutes-les-regions-desormais-dotees-dun-centre-de-reponse-aux-incidents-cyber
- Belgique : https://ccb.belgium.be/news/one-year-nis2-belgium-leading-way-and-moving-forward
- Allemagne : https://www.dlapiper.com/en/insights/publications/2026/02/nis-2-directive-transposed-in-germany
- Italie : https://www.cybersecurity360.it/legal/nis2-dal-2027-registrazione-semplificata-sul-portale-acn-cosa-cambia-per-le-aziende/
- Secfix : https://tech.eu/2026/02/25/secfix-raises-12m-series-a-to-build-end-to-end-security-compliance-platform/
