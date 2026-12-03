---
# ALERTE PRÉCOCE — INCIDENT IMPORTANT (Art. 23 §4.a de la Directive 2022/2555)
# Brouillon préparé par l'outil. La notification est faite par l'entité elle-même.
# À adapter et valider avant transmission au CSIRT/ANSSI
---

**Alerte émise par :** {{ entite_nom }} ({{ entite_siret }})  
**Date et heure :** {{ date_alerte }}  
**Identifiant incident :** {{ id_incident }}  
**Délai depuis détection :** {{ date_alerte }} (< 24 h, art. 23 §4.a)

## 1. Responsable et contacts

| Champ | Valeur |
| --- | --- |
| Responsable de la sécurité | {{ contact_responsable }} |
| Email | {{ contact_email }} |
| Téléphone | {{ contact_telephone }} |

## 2. Description de l'incident

{{ description_breve }}

**Systèmes affectés :**  
{{ systemes_affectes }}

**Nombre d'utilisateurs potentiellement affectés :**  
{{ utilisateurs_touches }}

## 3. Nature de l'incident (suspectée)

L'incident est actuellement suspecté d'être :  
{{ nature_soupconnee }}

## 4. Impact transfrontalier potentiel

Impact transfrontalier possible : {{ impact_transfrontalier }}

## 5. Actions en cours

Les mesures de mitigation suivantes sont actuellement en cours :  
{{ actions_en_cours }}

## Remarque importante

Cette alerte est un **brouillon préparé par l'outil de preuve NIS2**. Elle ne remplace pas la notification officielle que l'entité transmet elle-même au CSIRT ou à l'autorité compétente. L'entité demeure seule responsable du contenu, de l'exactitude et de la transmission de sa notification.
