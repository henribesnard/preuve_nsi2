# Modèles documentaires — Incidents NIS2

**Disclaimers** : Tous les gabarits et schémas ci-dessous sont des **brouillons préparés par l'outil Preuve NIS2**. Ils n'ont pas force de loi, ne remplacent pas les documents officiels établis par l'entité elle-même, et ne constituent pas une certification de conformité NIS2.

---

## Modèles incidents (Dir. 2022/2555, Art. 23)

### Registre `registre.yaml`

Registre centralisé des incidents graves avec dates, critères et impact. Variables fictives pour validation.

### Qualification `qualification.yaml`

**Schéma de qualification d'un incident** selon les critères de la directive NIS2 et du règlement 2024/2690 :

- Critère général (Art. 23 §3) : impact significatif sur la provision de services
- Critères financiers et d'audience (Art. 3, 10, 14) : perte > 500 k€ ou 5% CA ; > 1% utilisateurs UE ou > 200 k utilisateurs
- Critères fournisseurs (Reg. 2024/2690 III) :
  - Accès non autorisé malveillant aux SI
  - Perte/destruction de données critiques
  - Indisponibilité service : **> 30 min DNS, > 1 h MSP/MSSP services numériques, > 1 h/semaine services de confiance** (critères alignés sur Reg. 2024/2690)
  - Pré-positionnement pour perturbation future
  - Incidents récurrents (2+ en 6 mois, même cause)

### Alerte 24h `alerte-24h.md` + `.yaml`

**Alerte précoce (24 heures)** : indication de l'alerte, nature soupçonnée (malveillance, impact transfrontalier).

Schéma : entité, contact, indication brève, nature, impact transfrontalier suspecté, systèmes affectés.

### Notification 72h `notification-72h.md` + `.yaml`

**Notification complète (72 heures)** : mise à jour de l'alerte, évaluation initiale (sévérité, impact confirmé, IoC).

Schéma : entité, contact, mise à jour, nature confirmée, sévérité, systèmes/données/utilisateurs affectés, impact transfrontalier évalué, IoC.

### Rapport final 1 mois `rapport-final-1-mois.md` + `.yaml`

**Rapport final (jusqu'à 1 mois)** : détail complet (cause première, mesures, leçons apprises).

Schéma : entité, contact, chronologie détaillée, analyse cause première, systèmes/données affectés, nature confirmée, **impact transfrontalier (Art. 23 §4(d)(iv) Directive 2022/2555)**, finances, durée, mesures de remédiation, IoC, leçons apprises, notifications externes, declaration CNIL si applicable.

---

## Modèles rapport direction

### Gabarit `rapport-direction/gabarit.md` + `variables.yaml`

**Rapport pour la direction exécutive et/ou conseil d'administration** après incident grave.

**Contient** : résumé, causes, impact, chronologie urgence, state remédiation, respect délais (alerte 24h, notification 72h, rapport 1 mois), pertes financières, impact réputation/clients, décisions stratégiques exigées, formation dirigeants, plan amélioration court/moyen terme, investissements.

**Mention explicite** : « PAS une certification de conformité NIS2 » (en-tête et § « Avertissement important »).

---

## Modèles fournisseurs

### Questionnaire `fournisseurs/questionnaire.yaml`

**Questionnaire pour évaluer un incident grave chez un fournisseur** (services numériques, MSSP, etc.).

Critères qualifications fournisseurs (Reg. 2024/2690 III.a-c) : accès non autorisé, perte données, indisponibilité, pré-positionnement, incidents récurrents.

Verdict final : incident grave / mineur / sans impact.

### Clauses types `fournisseurs/clauses-types.md`

**Clauses types de contrat fournisseur** pour encadrer les obligations de notification, coopération, audit et indemnisation en cas d'incident grave.

**Contient** : définition incident grave (étendue à Reg. 2024/2690), délais notification (24h/72h/1 mois), contenu min., coopération/audit, responsabilité, assurance, mesures sécurité minimales, conformité NIS2, partage avec autorités.

**⚠️ À RELIRE PAR UN AVOCAT AVANT UTILISATION.**

---

## Validation et cohérence

Tous les gabarits (`.md`) et schémas (`.yaml`) sont validés en CI :

- Schéma YAML conforme
- Toute variable déclarée dans le `.yaml` doit être utilisée dans le `.md` (ou `{%if%}` optionnelle)
- Pas de variable utilisée non-déclarée

Tous les gabarits sont rendus avec des valeurs fictives (pas de `{{ }}` résiduel).

---

## Ressources externes

- **Directive 2022/2555 (NIS2)** : [EUR-Lex CELEX:32022L2555](https://eur-lex.europa.eu/eli/dir/2022/2555/oj)
- **Règlement (UE) 2024/2690** : [EUR-Lex CELEX:32024R2690](https://eur-lex.europa.eu/eli/reg/2024/2690/oj)
- **ANSSI — Notifications d'incidents** : [anssi.gouv.fr](https://www.anssi.gouv.fr)

---

**Non-vérifiés** (voir rapport S-06) : formulaire de qualification CERT-FR de référence (non publiquement accessible).

Chaque entité doit adapter ces modèles à sa situation légale, réglementaire et contractuelle.
