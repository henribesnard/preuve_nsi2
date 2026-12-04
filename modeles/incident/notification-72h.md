---
# NOTIFICATION — INCIDENT IMPORTANT (Art. 23 §4 de la Directive 2022/2555)
# Brouillon préparé par l'outil. La notification est faite par l'entité elle-même.
# À adapter et valider avant transmission au CSIRT/ANSSI
---

**Notification transmise par :** {{ entite_nom }} ({{ entite_siret }})  
**Date et heure de notification :** {{ date_notification }}  
**Identifiant incident :** {{ id_incident }}  
**Délai depuis détection :** max. 72 heures (art. 23 §4)

## 1. Contact responsable

| Champ | Valeur |
| --- | --- |
| Responsable de la sécurité | {{ contact_responsable }} |
| Email | {{ contact_email }} |
| Téléphone | {{ contact_telephone }} |

## 2. Mise à jour de l'alerte

{{ mise_a_jour_alerte }}

## 3. Nature confirmée

**Nature :** {{ nature_confirmee }}

**Vecteur initial d'accès (si connu) :**  
{{ vecteur_initial }}

## 4. Évaluation initiale

### Sévérité

{{ evaluation_severite }}

### Impact confirmé

**Systèmes/services affectés (détail) :**  
{{ systemes_affectes_complets }}

**Nombre confirmé d'utilisateurs affectés :**  
{{ utilisateurs_confirme }}

**Types de données affectées :**  
{{ donnees_affectees }}

### Transfrontalière

{{ impact_transfrontalier_evalue }}

## 5. Indicateurs de compromission (IoC)

{{ indicateurs_compromission }}

## 6. Prochaines étapes

Rapport final complet avant 1 mois avec analyse complète, mesures de remédiation et leçons apprises.

## Remarque importante

Cette notification est un **brouillon préparé par l'outil de preuve NIS2**. Elle ne remplace pas la notification officielle que l'entité transmet elle-même au CSIRT ou à l'autorité compétente. L'entité demeure seule responsable du contenu, de l'exactitude et de la transmission de sa notification. Elle doit notamment vérifier que tous les éléments requis par l'article 23 §4 de la directive 2022/2555 sont présents et documentés.

**Directive 2022/2555 (NIS2), article 23 §4** — Chaque État membre s'assure que les entités visées à l'article 1er communiquent, sans retard injustifié :
- Alerte précoce (24 h) : indication d'une alerte, nature suspectée (malveillante ou impact transfrontalier)
- Notification (72 h) : mise à jour des informations de l'alerte, évaluation initiale (sévérité, impact, IoC)
- Rapport final (jusqu'à 1 mois) : détail complet de l'incident, analyse, impact, mesures prises
