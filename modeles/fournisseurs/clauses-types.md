---
# CLAUSES TYPES POUR CONTRATS DE PRESTATION
# ⚠️ À RELIRE PAR UN AVOCAT AVANT UTILISATION
# 
# Ce document est un brouillon de clauses types pour les contrats de prestation
# de services numériques (SaaS, services managés, intégrations, etc.).
# Il n'est pas un document juridique complet et doit être adapté à votre contexte,
# revu par un avocat et intégré dans vos conditions générales et contrats de service.
#
# La responsabilité de la conformité juridique incombe entièrement à l'entité
# qui utilise ces clauses.
---

## 1. Sécurité de l'information et de la conformité

**1.1 Obligations de sécurité du prestataire**

Le prestataire s'engage à mettre en place et maintenir des mesures de sécurité appropriées à l'état de l'art, couvrant au minimum :
- Chiffrement des données en transit et au repos ;
- Contrôle d'accès basé sur les rôles (RBAC) ou équivalent ;
- Journalisation et audit de tous les accès aux données du client ;
- Authentification multi-facteur pour l'accès administrateur ;
- Mises à jour régulières de sécurité et patchs ;
- Tests de pénétration et évaluations de vulnérabilités au moins annuels ;
- Plan de réponse aux incidents avec procédure de notification dans les [délai à définir] heures.

**1.2 Certifications et audits**

Le prestataire dispose de [certification(s) requise(s) : ISO 27001, SOC 2 Type II, etc.] et s'engage à fournir annuellement un rapport d'audit indépendant ou équivalent. Le client dispose du droit d'audit : le prestataire autorise le client à réaliser des audits de sécurité, avec un préavis de [délai à définir] jours, au maximum [fréquence à définir] fois par an.

**1.3 Conformité NIS2**

Si le prestataire est opérateur de services essentiels (OSE) ou fournisseur de services numériques (FSN) selon la directive NIS2, il s'engage à se conformer aux exigences applicables de la directive 2022/2555 et de ses décrets d'application, notamment en matière de notification d'incidents.

**1.4 Conformité RGPD**

Le prestataire s'engage à se conformer au Règlement Général sur la Protection des Données (Règlement UE 2016/679) et aux réglementations nationales de protection des données. Un accord de traitement des données (Data Processing Agreement - DPA) sera conclu conformément à l'article 28 du RGPD, définissant les responsabilités respectives.

---

## 2. Incidents de sécurité et notification

**2.1 Notification d'incident**

En cas d'incident de sécurité affectant les données ou services du client, le prestataire notifiera le client sans retard injustifié et en tout cas dans les [délai à définir, ex. 24 heures] heures de la découverte de l'incident. La notification comprendra :
- Description de l'incident ;
- Types de données affectées ;
- Nombre estimé d'utilisateurs affectés ;
- Actions immédiatement prises ;
- Contacts pour les informations complémentaires.

**2.2 Coopération en cas d'incident**

Le prestataire s'engage à coopérer pleinement avec le client et les autorités compétentes (CSIRT, CNIL, etc.) en cas d'incident, notamment en fournissant :
- Accès aux journaux et traces d'audit ;
- Indices de compromission (IoC) ;
- Résultats des analyses forensiques ;
- Plan de remédiation.

---

## 3. Continuité de service et récupération d'après sinistre

**3.1 Niveaux de service (SLA)**

Le prestataire s'engage à maintenir une disponibilité de [% à définir, ex. 99,5%] pour les services critiques. Les détails du SLA sont définis en annexe.

**3.2 Plan de continuité de métier (PCS) et plan de récupération d'après sinistre (PRAD)**

Le prestataire dispose de plans formels de continuité et de récupération, et fournit annuellement une attestation de son plan. Les objectifs minimums sont :
- RPO (Recovery Point Objective) : [durée à définir, ex. 24 heures] ;
- RTO (Recovery Time Objective) : [durée à définir, ex. 48 heures].

**3.3 Sauvegardes**

Le prestataire réalise régulièrement des sauvegardes des données du client, au moins [fréquence à définir], et teste régulièrement la restauration. Les sauvegardes sont stockées dans un site géographique distinct du système de production.

---

## 4. Gestion des données et résiliation

**4.1 Localisation des données**

Les données du client sont stockées dans [zone géographique à définir : ex. Union Européenne]. Toute exception doit être justifiée et approuvée par écrit par le client.

**4.2 Propriété des données**

Les données du client restent la propriété du client. Le prestataire est un simple prestataire de services et n'acquiert aucun droit de propriété ou de licence sur ces données.

**4.3 Restitution et destruction des données**

À l'expiration ou la résiliation du contrat, le prestataire s'engage à :
- Restituer l'intégralité des données du client dans un format standard et convenu, dans un délai de [durée à définir, ex. 30 jours] ;
- Ou détruire complètement les données sous supervision du client, avec attestation écrite ;
- Certifier que toutes les copies ont été supprimées, y compris les sauvegardes et les environnements de test.

**4.4 Délai de préavis et transition**

Le contrat peut être résilié par l'une ou l'autre partie avec un préavis de [durée à définir, ex. 90 jours]. Le prestataire s'engage à assurer la transition vers un prestataire concurrent, notamment en fournissant l'accès aux données et en assistant à la migration.

---

## 5. Sous-traitants et tiers

**5.1 Autorisation des sous-traitants**

Le prestataire ne peut engager un sous-traitant ou un tiers pour accéder aux données du client sans l'autorisation préalable écrite du client. Une liste mise à jour des sous-traitants autorisés est fournie en annexe.

**5.2 Clause de transfert de responsabilité**

Le prestataire reste responsable vis-à-vis du client de l'exécution de ses obligations, même s'il engage des sous-traitants.

---

## 6. Limitation de responsabilité

**6.1 Responsabilité du prestataire**

Le prestataire est responsable de tout dommage direct résultant d'une violation de ses obligations en matière de sécurité, de conformité ou de protection des données. Sauf accord contraire, la responsabilité est plafonnée à [montant à définir ou multiple du coût du service annuel, ex. 12 mois de frais].

**6.2 Exclusions**

Le prestataire n'est pas responsable des dommages indirects, consécutifs ou de perte de bénéfices, sauf en cas de négligence grave ou de violation intentionnelle.

---

## 7. Audit de conformité et inspection

**7.1 Droit d'accès et d'inspection**

Le client dispose du droit d'inspecter, ou de faire inspecter par un tiers autorisé, les systèmes et les pratiques du prestataire, avec un préavis raisonnable. Les inspections ne doivent pas perturber le fonctionnement normal des services.

**7.2 Résultats d'audit**

Le prestataire s'engage à corriger toute non-conformité ou faille de sécurité identifiée lors d'un audit, dans un délai convenu (ex. plans de correction dans les 30 jours pour les défauts critiques).

---

## 8. Droit applicable et règlement des litiges

**8.1 Droit applicable**

Le présent contrat est régi par la loi de [juridiction à définir, ex. France / droit de l'Union Européenne].

**8.2 Règlement des litiges**

Tout différend sera d'abord soumis à une tentative de résolution amiable. En cas d'échec, le litige sera porté devant [juridiction compétente à définir, ex. tribunal de commerce de Paris].

---

## 9. Durée et renouvellement

**9.1 Terme initial**

Le contrat entre en vigueur à la date de signature et demeure en vigueur pour une période initiale de [durée à définir, ex. 12 mois].

**9.2 Renouvellement**

Le contrat est renouvelé tacitement pour des périodes successives de [durée à définir, ex. 12 mois], sauf résiliation notifiée par écrit [préavis à définir] avant l'expiration.

---

## 10. Dispositions générales

**10.1 Confidentialité**

Le prestataire s'engage à maintenir la confidentialité de toutes les informations du client obtenues dans l'exercice de ses fonctions, y compris après la fin du contrat.

**10.2 Modification des clauses**

Toute modification du présent contrat doit être approuvée par écrit par les deux parties. Les modifications aux conditions de service ou aux tarifs peuvent être proposées avec un préavis de [durée à définir, ex. 90 jours].

---

## ⚠️ AVERTISSEMENT FINAL

Ces clauses types sont fournies à titre informatif et ne constituent pas un conseil juridique. Avant d'utiliser ces clauses dans un contrat, vous DEVEZ :

1. **Les faire relire par un avocat** spécialisé en droit de l'informatique et des données ;
2. **Les adapter** à votre situation juridique, votre secteur d'activité et vos risques spécifiques ;
3. **Les valider** avec votre direction juridique et votre direction générale ;
4. **Les tester** dans un audit ou un audit juridique avant utilisation en production.

La responsabilité de la conformité juridique et de la protection des données incombe entièrement à votre entité. Ne pas appliquer cette clause « à relire par un avocat » expose votre entité à des risques contractuels, réglementaires et opérationnels importants.
