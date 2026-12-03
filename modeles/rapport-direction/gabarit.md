---
# RAPPORT POUR LA DIRECTION
# Brouillon préparé par l'outil de preuve NIS2.
# À adapter, valider et enrichir par le RSI avant remise à la direction.
# Ce rapport n'est PAS une certification de conformité ni une garantie de sécurité.
---

**À :** {{ dirigeant_nom }}, {{ dirigeant_titre }}  
**De :** {{ responsable_securite_nom }}, Responsable de la sécurité de l'information  
**Période :** {{ periode_debut }} à {{ periode_fin }}  
**Entité :** {{ entite_nom }} ({{ entite_siret }})  
**Date du rapport :** {{ date_rapport }}

---

## Résumé exécutif

{{ resume_executif }}

**Posture de sécurité générale :** {{ posture_securite }}  
{{#score_maturite}}
**Score de maturité :** {{ score_maturite }}
{{/score_maturite}}

---

## 1. Avancement des objectifs stratégiques

### Objectifs de la période

{{ objectifs_strategiques }}

### Avancement

{{ objectifs_avancement }}

{{#mesures_en_retard}}
### Mesures en retard

{{ mesures_en_retard }}
{{/mesures_en_retard}}

{{#preuves_expirees}}
### Preuves et attestations expirées

{{ preuves_expirees }}
{{/preuves_expirees}}

---

## 2. Incidents et événements de sécurité

{{#incidents_periode}}
{{ incidents_periode }}
{{/incidents_periode}}

{{#incidents_importants}}
### Incidents importants (NIS2)

{{ incidents_importants }}
{{/incidents_importants}}

---

## 3. Paysage des risques

### Risques majeurs identifiés

{{ risques_majeurs }}

{{#risques_en_augmentation}}
### Risques en augmentation ou nouveaux risques

{{ risques_en_augmentation }}
{{/risques_en_augmentation}}

---

## 4. Conformité réglementaire

{{#conformite_nis2_etat}}
**NIS2 :** {{ conformite_nis2_etat }}
{{/conformite_nis2_etat}}

{{#conformite_rgpd_etat}}
**RGPD :** {{ conformite_rgpd_etat }}
{{/conformite_rgpd_etat}}

---

## 5. Décisions à prendre

{{#decision_1_titre}}
### {{ decision_1_titre }}

{{ decision_1_description }}

**Options :**  
{{ decision_1_options }}
{{/decision_1_titre}}

{{#decision_2_titre}}
### {{ decision_2_titre }}

{{ decision_2_description }}

**Options :**  
{{ decision_2_options }}
{{/decision_2_titre}}

{{#decision_3_titre}}
### {{ decision_3_titre }}

{{ decision_3_description }}

**Options :**  
{{ decision_3_options }}
{{/decision_3_titre}}

---

## 6. Formation et sensibilisation des dirigeants

{{#attestation_formation_date}}
**Dernière formation :** {{ attestation_formation_date }}  
**Thème :** {{ attestation_formation_theme }}  
**Prestataire :** {{ attestation_formation_prestataire }}  
**Nombre de dirigeants formés :** {{ attestation_formation_nb_dirigeants }}
{{/attestation_formation_date}}

---

## 7. Investissements et budget

{{#investissements_prevus}}
**Investissements prévus :** 
{{ investissements_prevus }}
{{/investissements_prevus}}

{{#budget_securite_demande}}
**Budget de sécurité demandé :** {{ budget_securite_demande }} EUR
{{/budget_securite_demande}}

{{#ressources_humaines}}
**Ressources humaines :**  
{{ ressources_humaines }}
{{/ressources_humaines}}

---

## 8. Recommandations

{{ actions_recommandees }}

---

## Avertissement important

Ce rapport est un **brouillon préparé par l'outil de preuve NIS2**. Il n'est **pas** :
- Une certification de conformité
- Une garantie de sécurité
- Un avis juridique
- Une preuve de mise en conformité réglementaire

Le rapport doit être examiné, enrichi, validé et signé par le responsable de la sécurité de l'information (ou equivalent) avant d'être remis à la direction. L'entité seule est responsable de l'exactitude et de l'intégrité du contenu.

---

**Visas et validations :**

| Rôle | Nom | Date | Signature |
| --- | --- | --- | --- |
| RSI / CISO | | | |
| Dirigeant | | | |

