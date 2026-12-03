---
# NOTIFICATION COMPLÈTE — INCIDENT IMPORTANT (Art. 23 §4.b de la Directive 2022/2555)
# Brouillon préparé par l'outil. La notification est faite par l'entité elle-même.
# À adapter et valider avant transmission au CSIRT/ANSSI
---

**Notification émise par :** {{ entite_nom }} ({{ entite_siret }})  
**Date et heure :** {{ date_notification }}  
**Identifiant incident :** {{ id_incident }}  
**Délai depuis détection :** {{ date_notification }} (< 72 h, art. 23 §4.b)

## 1. Responsable et contacts

| Champ | Valeur |
| --- | --- |
| Responsable de la sécurité | {{ contact_responsable }} |
| Email | {{ contact_email }} |
| Téléphone | {{ contact_telephone }} |

## 2. Description détaillée de l'incident

{{ description_detaillee }}

## 3. Systèmes et données affectés

**Systèmes d'information affectés :**  
{{ systemes_affectes }}

**Types de données affectées :**  
{{ donnees_affectees }}

**Nombre d'utilisateurs affectés :**  
{{ utilisateurs_touches }}

## 4. Nature et technique de l'incident

**Nature confirmée :** {{ nature_confirmee }}

{{#nature_malveillance_detail}}
**Détail de l'attaque (si malveillante) :**  
{{ nature_malveillance_detail }}
{{/nature_malveillance_detail}}

## 5. Évaluation de l'impact

**Sévérité :** {{ severite }}

**Impact sur la provision de services :**  
{{ impact_operationnel }}

**Perte financière estimée :** {{ pertes_financieres_estimees }} EUR

**Impact transfrontalier :** {{ impact_transfrontalier }}

## 6. Indicateurs de compromission

Les indicateurs de compromission (IoC) suivants sont disponibles et peuvent être partagés :  
{{ indicateurs_compromission }}

## 7. Actions de mitigation

Les mesures de mitigation et de remédiation suivantes ont été ou sont actuellement mises en place :  
{{ actions_de_mitigation }}

**Statut actuel :** {{ statut_resolution }}

## Remarque importante

Cette notification est un **brouillon préparé par l'outil de preuve NIS2**. Elle ne remplace pas la notification officielle que l'entité transmet elle-même au CSIRT ou à l'autorité compétente. L'entité demeure seule responsable du contenu, de l'exactitude et de la transmission de sa notification. Elle doit notamment vérifier que tous les éléments requis par l'article 23 §4 de la directive 2022/2555 sont présents.
