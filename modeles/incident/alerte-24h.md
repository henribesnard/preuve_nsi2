---
# ALERTE PRÉCOCE — INCIDENT IMPORTANT (Art. 23 §4 de la Directive 2022/2555)
# Brouillon préparé par l'outil. La notification est faite par l'entité elle-même.
# À adapter et valider avant transmission au CSIRT/ANSSI
---

**Alerte transmise par :** {{ entite_nom }} ({{ entite_siret }})  
**Date et heure d'alerte :** {{ date_alerte }}  
**Identifiant incident :** {{ id_incident }}  
**Délai depuis détection :** max. 24 heures (art. 23 §4)

## 1. Contact responsable

| Champ | Valeur |
| --- | --- |
| Responsable de la sécurité | {{ contact_responsable }} |
| Email | {{ contact_email }} |
| Téléphone | {{ contact_telephone }} |

## 2. Indication de l'alerte

{{ indication_alerte }}

## 3. Nature suspectée

**Nature :** {{ nature_soupconnee }}

**Description succincte :**  
{{ description_courte_incident }}

## 4. Évaluation préalable

**Impact transfrontalier suspecté :**  
{{ impact_transfrontalier_soupsonne }}

**Systèmes/services affectés :**  
{{ systemes_affectes_alerte }}

**Nombre estimé d'utilisateurs affectés (si connectable à 24h) :**  
{{ utilisateurs_estime }}

## 5. Prochaines étapes

Notification complète avant 72 heures avec mise à jour des informations.

## Remarque importante

Cet alerte est un **brouillon préparé par l'outil de preuve NIS2**. Elle ne remplace pas l'alerte officielle que l'entité transmet elle-même au CSIRT ou à l'autorité compétente. L'entité demeure seule responsable du contenu, de l'exactitude et de la transmission de son alerte. Elle doit notamment vérifier que tous les éléments requis par l'article 23 §4 de la directive 2022/2555 sont présents et documentés.

**Directive 2022/2555 (NIS2), article 23 §4** — Chaque État membre s'assure que les entités visées à l'article 1er communiquent, sans retard injustifié :
- Alerte précoce (24 h) : indication d'une alerte, nature suspectée (malveillante ou impact transfrontalier)
- Notification (72 h) : mise à jour des informations de l'alerte, évaluation initiale
- Rapport final (jusqu'à 1 mois) : détail complet de l'incident, analyse, impact, mesures prises
