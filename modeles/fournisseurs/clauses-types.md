---
# CLAUSES TYPES — INCIDENT IMPORTANT
# ⚠️ À RELIRE PAR UN AVOCAT AVANT UTILISATION
# Cet outil préparé par l'outil de preuve NIS2.
---

# Clauses types — Incidents graves et notification

Chaque clause doit être **relue et adaptée** par un avocat de l'entité avant inclusion dans les contrats. Ces clauses concernent les obligations de notification et de coopération en cas d'incident grave chez un fournisseur de services numériques ou un prestataire critique.

## 1. Définition d'un incident grave

**Clause 1.1 — Périmètre**

L'entité considère comme incident grave tout événement affectant la confidentialité, l'intégrité ou la disponibilité des services numériques fournis ou des données traitées, ayant l'une des conséquences suivantes :

a) Accès non autorisé malveillant ou accidentel aux systèmes d'information ou aux réseaux du fournisseur ;  
b) Perte, altération ou destruction de données critiques ou données personnelles ;  
c) Indisponibilité du service dépassant :
   - 30 minutes pour les services de résolution DNS ;
   - 1 heure pour les services numériques critiques ;
   - 1 heure par semaine en cumulé pour les services de confiance ;  
d) Pré-positionnement d'un acteur malveillant en vue d'une perturbation future ;  
e) Récurrence de 2 ou plus incidents ayant une cause identique ou similaire en l'espace de 6 mois.

**Référence légale** : Directive 2022/2555 (NIS2), article 23 ; Règlement (UE) 2024/2690, articles 3 à 14.

## 2. Obligation de notification

**Clause 2.1 — Délai de notification**

Le fournisseur s'engage à notifier l'entité de tout incident grave :

a) **Alerte précoce** : Dans les 24 heures de la détection de l'incident, avec indication de la nature soupçonnée (malveillante, accidentelle) et de tout impact transfrontalier potentiel ;  
b) **Notification complète** : Dans les 72 heures, avec évaluation initiale du sévérité, impact confirmé et indicateurs de compromission ;  
c) **Rapport final** : Dans le délai contractuel (si absent, par défaut 1 mois), avec analyse complète de la cause première, mesures de remédiation et leçons apprises.

**Mode de notification** : Email/téléphone immédiatement, suivi d'une documentation écrite.

## 3. Contenu minimum de la notification

**Clause 3.1 — Informations requises**

Chaque notification doit inclure :

- Identifiant et date/heure de l'incident ;
- Description succincte de la nature ;
- Systèmes et services affectés ;
- Nombre estimé d'utilisateurs finaux impactés ;
- Estimation du préjudice (données, services, finances) ;
- État d'avancement de la remédiation ;
- Indicateurs de compromission (IoC) si malveillance identifiée ;
- Mesures d'urgence en cours ;
- Contact responsable et mises à jour prévues.

## 4. Coopération et investigations

**Clause 4.1 — Droit d'audit et d'investigation**

L'entité conserve le droit de conduire des investigations et des audits techniques chez le fournisseur en suite d'un incident grave, aux frais du fournisseur si audit externe exigé par l'entité.

**Clause 4.2 — Accès aux données et logs**

Le fournisseur s'engage à fournir à l'entité :

- Accès complet aux logs de sécurité relatifs à l'incident (firewall, IDS/IPS, audit applicatif, OS) ;
- Copies de toute donnée/artefact d'investigation (dumps, captures mémoire, images disque) ;
- Rapports d'investigation menés intérieurement ;
- Résultats d'analyses malveillance si prestataire MSSP/analyse.

Les données conservent le secret professionnel et sont utilisées uniquement à titre d'investigation et de conformité.

## 5. Responsabilité et indemnisation

**Clause 5.1 — Responsabilité du fournisseur**

En cas d'incident grave résultant d'une défaillance de sécurité avérée du fournisseur :

- Perte de données personnelles : indemnisation des dommages aux personnes, plus frais CNIL et contentieux ;
- Indisponibilité service : indemnisation à hauteur des pertes business de l'entité (perte CA, surcoûts opérationnels) ;
- Perte/vol de propriété industrielle : indemnisation des dommages avérés + royalties/revenus perdus.

**Limitation** : Responsabilité capped à [X mois de CA] sauf faute grave ou dol.

**Clause 5.2 — Assurance responsabilité civile**

Le fournisseur s'engage à maintenir une couverture d'assurance responsabilité civile cyber d'au minimum [montant] EUR, avec notification 30 jours avant résiliation.

## 6. Mesures de prévention

**Clause 6.1 — Exigences de sécurité minimales**

Le fournisseur garantit le respect de [normes applicables] (ISO 27001, SOC 2 Type II, etc.) et s'engage à maintenir :

- Chiffrement des données en transit (TLS 1.2+) et au repos (AES 256+) ;
- Authentification multi-facteur pour l'accès administratif ;
- Segmentation réseau et isolation des environnements ;
- Plan de continuité de service (RTO/RPO : [à spécifier]) ;
- Évaluation annuelle de vulnérabilités et penetration testing ;
- Logs d'audit conservés min. [période] ans.

**Clause 6.2 — Corrections de sécurité**

Le fournisseur s'engage à déployer les patchs de sécurité critiques dans les [X jours] et les patchs majeurs dans les [Y jours].

## 7. Conformité réglementaire

**Clause 7.1 — Conformité NIS2**

Le fournisseur reconnaît que l'entité est assujettie à la Directive 2022/2555 (NIS2) et s'engage à coopérer pleinement avec l'entité pour respecter les obligations de notification aux autorités compétentes (CSIRT/ANSSI) dans les délais prévus (24 h, 72 h, 1 mois).

**Clause 7.2 — Partage avec autorités**

L'entité peut être légalement tenue de communiquer les informations d'incident au CSIRT/ANSSI. Le fournisseur autorise par avance cette communication, sans demande d'accord supplémentaire, en accord avec le secret commercial et les lois applicables.

## 8. Les faire relire par un avocat

⚠️ **IMPORTANT** : Ces clauses sont des modèles génériques. Chaque entité doit les adapter selon :

- Son secteur d'activité (énergie, santé, finances, etc.) et obligations réglementaires spécifiques ;
- La nature et la criticité du service fourni ;
- Sa capacité de négociation contractuelle ;
- Les lois applicables (droit français, droit de l'UE) ;
- Ses risques spécifiques et tolérance au risque.

**Un avocat spécialisé en droit de la cybersécurité et en droit des contrats doit valider tout contrat fournisseur avant signature.**

---

**Directive 2022/2555 (NIS2)** — Les entités essentielles et importantes doivent mettre en place des mesures de cybersécurité proportionnées, notifier les incidents graves aux autorités compétentes dans les délais prescrits, et encadrer contractuellement leurs fournisseurs critiques.

**Règlement (UE) 2024/2690** — Spécifie les critères détaillés d'importance des incidents pour les fournisseurs de services numériques, les MSSP, et les services de confiance.
