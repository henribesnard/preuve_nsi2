---
# RAPPORT FINAL — INCIDENT IMPORTANT (Art. 23 §4 de la Directive 2022/2555)
# Brouillon préparé par l'outil. Le rapport est établi par l'entité elle-même.
# À adapter et valider avant transmission au CSIRT/ANSSI
---

**Rapport établi par :** {{ entite_nom }} ({{ entite_siret }})  
**Date du rapport :** {{ date_rapport }}  
**Identifiant incident :** {{ id_incident }}  
**Délai depuis détection :** {{ date_rapport }} (jusqu'à 1 mois, art. 23 §4)

## 1. Responsable et contacts

| Champ | Valeur |
| --- | --- |
| Responsable de la sécurité | {{ contact_responsable }} |
| Email | {{ contact_email }} |
| Téléphone | {{ contact_telephone }} |

## 2. Résumé exécutif

{{ resume_executif }}

## 3. Chronologie détaillée

{{ chronologie_detaillee }}

## 4. Analyse de la cause première

{{ analyse_root_cause }}

## 5. Systèmes et données affectés (détail final)

**Systèmes d'information affectés :**  
{{ systemes_affectes }}

**Types de données affectées :**  
{{ donnees_affectees }}

**Nombre total d'utilisateurs affectés :**  
{{ utilisateurs_touches }}

## 6. Nature de l'incident (verdict final)

**Nature :** {{ nature_confirmee }}

{{#attribut_attaquant}}
**Attribution supposée :**  
{{ attribut_attaquant }}
{{/attribut_attaquant}}

{{#vecteur_initial}}
**Vecteur initial d'accès :**  
{{ vecteur_initial }}
{{/vecteur_initial}}

## 7. Impact transfrontalier (Art. 23 §4(d)(iv) Directive 2022/2555)

{{ impact_transfrontalier_detail }}

## 8. Impact financier

**Perte financière directe confirmée :** {{ pertes_financieres_confirmees }} EUR

**Perte financière indirecte estimée :** {{ pertes_financieres_estimees_indirectes }} EUR

**Impact opérationnel :**  
{{ impact_operationnel_final }}

## 9. Durée de l'incident

**Durée totale :** {{ duree_total_incident }}

**Durée de l'indisponibilité :**  
{{ duree_service_indisponible }}

## 10. Mesures de remédiation et prévention

**Mesures de mitigation et remédiation :**  
{{ actions_de_mitigation_complete }}

**Systèmes restaurés ou renforcés :**  
{{ systemes_restaures }}

**Actions préventives implémentées :**  
{{ actions_preventives }}

## 11. Indicateurs de compromission

{{ indicateurs_compromission_complets }}

## 12. Leçons apprises

{{ lecons_apprises }}

## 13. Notifications externes

**Tiers notifiés :**  
{{ notifications_externes }}

{{#declaration_cnil}}
**Déclaration CNIL :**  
{{ declaration_cnil }}
{{/declaration_cnil}}

## Remarque importante

Ce rapport est un **brouillon préparé par l'outil de preuve NIS2**. Il ne remplace pas le rapport officiel que l'entité transmet elle-même au CSIRT ou à l'autorité compétente. L'entité demeure seule responsable du contenu, de l'exactitude et de la transmission de son rapport. Elle doit notamment vérifier que tous les éléments requis par l'article 23 §4 de la directive 2022/2555 sont présents et documentés.

**Directive 2022/2555 (NIS2), article 23 §4** — Chaque État membre s'assure que les entités visées à l'article 1er communiquent, sans retard injustifié, les informations suivantes au CSIRT ou, le cas échéant, à l'autorité compétente :
- Alerte précoce (24 h) : indication d'une alerte, nature suspectée (malveillante ou impact transfrontalier)
- Notification (72 h) : mise à jour des informations de l'alerte, évaluation initiale (sévérité, impact, IoC)
- Rapport final (jusqu'à 1 mois) : détail complet de l'incident, analyse, impact, mesures prises, **impact transfrontalier (art. 23 §4(d)(iv))**

**Règlement 2024/2690** : Fournit les critères détaillés pour qualifier un incident d'« important » pour les fournisseurs de services numériques, les MSSP, et autres.
