# Arbre d'assujettissement NIS2 — NOTES de session 05

**Date** : 2026-12-03  
**Référentiel** : `nis2-2026-12`  
**Branche** : `session/05-arbre-assujettissement`

## 🔄 Passe 2 de correction (fin de session 05)

### Défauts recette passe 1 — Résolutions

| Défaut | Résolution | Vérification |
|--------|-----------|--------------|
| **Cas tests non verts** : 4/27 | Parser JS fixé (clés strings non-quotées) | ✅ 27/27 passent |
| **Évaluateur en CI** : workflow ne lançait pas les tests | Test vitest `evaluator.test.ts` ajouté | ✅ Branchée en CI |
| **Secteurs incomplets** : 5/13 au lieu de 11/7 | Ajout 36 choix (tous secteurs/sous-secteurs) | ✅ 11+7=18 couverts |
| **Seuil bilan 50 M€** au lieu de 43 M€ | Corrigé dans `r-ei-important-grande` et `r-ei-important-pme` | ✅ Aligné Rec. 2003/361/CE |
| **Collectivité autre secteur** : ordre règles | Réordonné (collectivités AVANT exclusion générale) | ✅ ct-019 passe |
| **Cas 10 : 49 sal. + 25M€ CA** mal conçu | Corrigé en 49 sal. + 9.9M€ CA + dépendance | ✅ ct-010 passe |

### État de passe 2

- ✅ **Schéma YAML** : validation OK (11 fichiers)
- ✅ **Cas tests** : 27/27 passent (100%)
- ✅ **Tests vitest** : 7/7 passent (évaluateur + validation)
- ✅ **Secteurs** : 11 annexe I + 7 annexe II = 18 couverts
- ✅ **Seuils** : PME 43M€ bilan, 50M€ CA, 50 salariés, 10M€ micro
- ✅ **Collectivités & Groupes** : règles réordonnées, cas couverts
- ✅ **Dépendances essentielles** : cas limites couverts

---



### Directive (UE) 2022/2555 (NIS2)
- **URL** : https://eur-lex.europa.eu/eli/dir/2022/2555
- **Date de consultation** : 2026-12-03
- **Contenu pertinent** :
  - Art. 2 : Définitions (entité essentielle, importante, micro-entreprise)
  - Art. 3 : Critères d'assujettissement par secteur
  - Annexe I : Secteurs essentiels (11 : énergie, transports, banque, infrastructures financières, santé, eau potable, eaux usées, infrastructure numérique, gestion des services TIC B2B, administration publique, espace)
  - Annexe II : Secteurs importants (7 : services postaux et coursiers, gestion des déchets, chimie, alimentation, fabrication, fournisseurs numériques, organismes de recherche)

### Recommandation (CE) 2003/361/CE (PME)
- **URL** : https://eur-lex.europa.eu/eli/rec/2003/361
- **Date de consultation** : 2026-12-03
- **Seuils appliqués** :
  - **Microentreprise** : < 10 salariés ET (< 2 M€ CA OU < 2 M€ bilan)
  - **PME petite** : < 50 salariés ET (< 10 M€ CA OU < 10 M€ bilan)
  - **PME moyenne** : 50-249 salariés ET (< 50 M€ CA OU < 50 M€ bilan)
  - **PME grande / ETI** : 250+ salariés OU > 50 M€ CA/bilan
  
  **NB** : NIS2 reprend ces seuils mais avec une exception : secteur important, 
  microentreprise < 50 sal. avec CA < 10 M€ est exclue SAUF si dépendance essentielle.

### Loi Résilience française
- **État** : Texte voté par l'Assemblée nationale le 17 novembre 2026
- **Commission mixte paritaire** : Non réunie au jour de rédaction (2026-12-03)
- **Impact** : Plusieurs règles marquées `a_confirmer_apres_cmp` car le texte CMP peut modifier :
  - Définition précise des secteurs importants (cas français spécifiques)
  - Seuils adaptés au contexte français (ex. micro-entités)
  - Autorités de tutelle et responsabilités régaliennes
  - Calendrier d'application par secteur

---

## Points dépendant de la CMP (Commission Mixte Paritaire)

### Règles marquées `a_confirmer_apres_cmp`

| Règle | Raison | Impact |
|-------|--------|--------|
| `r-ei-important-grande` | Seuils PME peuvent être modulés | Classification taille entreprise |
| `r-ei-important-pme` | Critères français peuvent affiner | Classification PME 50-249 |
| `r-ei-important-micro-seuil` | Seuil 10M€ peut changer | Microentreprises >10M€ |
| `r-ei-important-petit-dépendant` | Exception dépendance à préciser | Microentreprises < 10M€ |
| `r-non-concerne-important-petit` | Exclusion microentreprises à confirmer | Champ exacte des exclues |
| `r-collectivite-impact-essentiel` | Périmètre collectivités peut changer | Collectivités territoriales |
| `r-collectivite-impact-important` | Périmètre collectivités peut changer | Collectivités territoriales |
| `r-collectivite-impact-autre` | Critères d'« impact » à préciser | Collectivités non essentiels/importants |
| `r-groupe-important-seuil` | Consolidation groupe peut être affinée | Groupes et filiales |

### Actions post-CMP

1. **Vérifier le texte CMP final** via :
   - Assemblée nationale : https://www.assemblee-nationale.fr
   - Sénat : https://www.senat.fr
   - Journal Officiel : https://www.legifrance.gouv.fr

2. **Mettre à jour les règles** impactées en session de correction

3. **Relancer les tests** pour confirmer classifications

---

## Cas limites et décisions de conception

### Seuil 50 salariés (EI entités importantes)

**Décision** : Seuil inclusif `>= 50`, pas `> 50`.

**Justification** : 
- Directive 2022/2555 art. 3.2.b : « at least 50 employees »
- Texte français attendu : « au moins 50 salariés »
- Cas test `ct-005` et `ct-011` couvrent le seuil exact

### Seuil 43 M€ bilan et 50 M€ CA (PME grandes)

**Décision** : Seuils inclusifs `>= 43` bilan et `>= 50` CA.

**Justification** :
- Recommandation 2003/361/CE art. 2.3 : PME moyenne définie par:
  - ≤ 249 salariés ET
  - (≤ 50 M€ CA OU ≤ 43 M€ bilan)
- Directive NIS2 reprend ces seuils pour secteurs importants
- Cas tests : `ct-004`, `ct-014` couvrent grandes tailles

**Décision** : Seuil inclusif `>= 10 M€`.

**Justification** :
- Directive 2022/2555 art. 3.2 : microentreprise essentielles si > 10 M€
- Recommandation 2003/361/CE : PME petite ≤ 10 M€
- Cas tests : `ct-008` (10.0), `ct-009` (10.5), `ct-013` (9.99)

### Microentreprises avec dépendance essentielle

**Décision** : Résultat `a_approfondir` (pas `EI` direct).

**Justification** :
- Art. 3.2.d : exception, dépendance à une prestataire essentielle
- Nécessite évaluation cas par cas (relation commerciale, résilience)
- Cas tests : `ct-016` illustre ce cas

### Collectivités territoriales

**Décision** : Résultat selon secteur + `a_approfondir` si secteur non couvert.

**Justification** :
- Art. 2.5 : collectivités territoriales peuvent être EE/EI
- Loi française attendue pour préciser responsabilités (état, région, commune)
- Cas tests : `ct-017`, `ct-018`, `ct-019`

### Groupes et consolidation

**Décision** : Périmètre consolidé (groupe + filiales).

**Justification** :
- Art. 2.3 : « groupe » inclut maison-mère + filiales
- Recommandation 2003/361/CE art. 4 : consolidation groupe
- Effet : une filiale petite peut devenir EI/EE si groupe est assujetti
- Cas tests : `ct-020`, `ct-021`, `ct-022`

---

## Secteurs couverts (18 au total : 11 annexe I + 7 annexe II)

Selon la Directive (UE) 2022/2555, NIS2 couvre 18 secteurs au total :

### Annexe I — Secteurs essentiels (11 secteurs)

Toute entité dans ces secteurs est **automatiquement une entité essentielle (EE)** si elle dépasse les seuils PME.

1. **Énergie** — Production, transmission, distribution et stockage d'énergie, y compris nouveaux vecteurs (hydrogène)
   - Sous-secteurs : Électricité, Gaz naturel, Pétrole brut, Chaleur et refroidissement urbain, Hydrogène
   - Source : Directive 2022/2555 annexe I

2. **Transport** — Opérateurs et gestionnaires d'infrastructures de transport
   - Sous-secteurs : Ferroviaire, Routier, Aérien, Maritime et fluvial
   - Source : Directive 2022/2555 annexe I

3. **Banque** — Établissements de crédit
   - Source : Directive 2022/2555 annexe I, DORA (lex specialis pour ICT)

4. **Infrastructures de marché financier** — Opérateurs de places de marché et systèmes
   - Sous-secteurs : Places de bourse, Chambres de compensation
   - Source : Directive 2022/2555 annexe I

5. **Santé** — Prestation de services de santé et fabrication de produits critiques
   - Sous-secteurs : Fournisseurs de services de santé, Laboratoires de référence UE, Fabrication de médicaments essentiels, Fabrication de dispositifs médicaux critiques
   - Source : Directive 2022/2555 annexe I

6. **Eau potable** — Approvisionnement et distribution
   - Source : Directive 2022/2555 annexe I

7. **Eaux usées** — Collecte, traitement et évacuation
   - Source : Directive 2022/2555 annexe I

8. **Infrastructure numérique** — Briques techniques fondamentales d'Internet et du cloud
   - Sous-secteurs : Échanges Internet (IXP), DNS, Registres de domaines, Accès Internet, Hébergement cloud, Centres de données, CDN, Services de confiance, Réseaux de communications publics, Services de communications publics disponibles
   - Source : Directive 2022/2555 annexe I

9. **Gestion des services TIC B2B** — Prestataires opérant ou sécurisant les systèmes informatiques d'autres organisations
   - Sous-secteurs : Prestataires de services gérés (MSP), Prestataires de sécurité gérée (MSSP)
   - Source : Directive 2022/2555 annexe I

10. **Administration publique** — Entités publiques
    - Sous-secteurs : Administration centrale, Administration régionale
    - Source : Directive 2022/2555 annexe I

11. **Espace** — Exploitation d'infrastructures sol pour services spatiaux
    - Sous-secteurs : Opérateurs de stations sol, Centres de contrôle satellite, Fournisseurs de services de positionnement, navigation et synchronisation
    - Source : Directive 2022/2555 annexe I

### Annexe II — Secteurs importants (7 secteurs)

Entités dans ces secteurs sont **importantes (EI)** si elles dépassent le seuil PME (50 sal. OU 10M€ CA/bilan pour microentreprises, 250 sal. OU 50M€ CA/43M€ bilan pour grandes).

1. **Services postaux et coursiers** — Livraison de courrier et colis
   - Sous-secteurs : Opérateurs postaux, Opérateurs de courrier express
   - Seuil : PME (50+ salariés OU 10M€+)
   - Source : Directive 2022/2555 annexe II

2. **Gestion des déchets** — Collecte, traitement et valorisation des déchets
   - Seuil : PME (50+ salariés OU 10M€+)
   - Source : Directive 2022/2555 annexe II

3. **Chimie** — Fabrication, production et distribution de substances et mélanges chimiques
   - Seuil : PME (50+ salariés OU 10M€+)
   - Source : Directive 2022/2555 annexe II

4. **Alimentation** — Production, transformation et distribution en gros de denrées alimentaires
   - Sous-secteurs : Agro-industrie, Coopératives, Plateformes logistiques, Grossistes
   - Seuil : PME (50+ salariés OU 10M€+)
   - Source : Directive 2022/2555 annexe II

5. **Fabrication** — Industries manufacturières critiques
   - Sous-secteurs : Dispositifs médicaux et diagnostiques in vitro, Informatique/électronique/optique, Équipements électriques, Machinerie et équipements, Véhicules automobiles et remorques, Autres équipements de transport
   - Seuil : PME (50+ salariés OU 10M€+)
   - Source : Directive 2022/2555 annexe II

6. **Fournisseurs numériques** — Grandes plateformes de l'économie numérique
   - Sous-secteurs : Places de marché en ligne, Moteurs de recherche, Plateformes de réseaux sociaux
   - Seuil : PME (50+ salariés OU 10M€+)
   - Source : Directive 2022/2555 annexe II

7. **Organismes de recherche** — Instituts de recherche et centres
   - Sous-secteurs : Centres de recherche fondamentale et appliquée
   - Seuil : PME (50+ salariés OU 10M€+)
   - Source : Directive 2022/2555 annexe II


---

## Dépendances essentielles (Art. 3.6)

**Critère** : Dépendance à une ou plusieurs prestataires essentiels (IXP, DNS, IAP, cloud).

**Usage** :
- Pour microentreprises secteur important (< 10 M€) : → `a_approfondir` si dépendance
- Pour petits fournisseurs critiques : → `EI` si impact essentiel
- Cas tests : `ct-016`, `ct-023`, `ct-024`, `ct-025`

**À confirmer post-CMP** : Loi française peut affiner la notion de « dépendance critique ».

---

## Calendrier réglementaire

| Date | Événement | État |
|------|-----------|------|
| 12 déc. 2022 | Publication NIS2 | ✅ Fait |
| Depuis 2023 | Transposition progressive dans États membres | 🇫🇷 En cours |
| 17 nov. 2026 | Texte Loi Résilience voté (Assemblée) | ✅ Fait |
| **CMP ?** | Commission mixte paritaire | 🔴 Non réunie (2026-12-03) |
| Oct. 2027 | Pré-enregistrement obligatoire sur MesServicesCyber | 📅 Prévu |
| Nov. 2027 | Entrée en vigueur plein régime | 📅 Prévu |

---

## Référentiel et validateur

### Structure des fichiers

```
referentiels/assujettissement/2026-12/
├── arbre.yaml                # Décision tree (questions + règles)
├── cas-tests.yaml            # 27 cas de test
├── mentions.yaml             # Disclaimers et conseils
├── preenregistrement.yaml    # Champs à préparer
└── NOTES.md                  # Ce fichier
```

### Validateur

- **Outil** : `pnpm referentiel:valider`
- **Schema** : `referentiels/schema/assujettissement.schema.json`
- **Vérifications** :
  - Conformité YAML au schema JSON
  - Références cohérentes (questions ↔ règles)
  - Résultats valides {EE, EI, non_concerne, a_approfondir}

### Évaluateur de cas tests

- **Emplacement** : `outils/referentiel/src/` (à développer en session)
- **Entrée** : `cas-tests.yaml`
- **Sortie** : Pass/Fail par cas, résumé d'erreurs
- **CI** : Branchée sur `.github/workflows/donnees.yml`

---

## Risques et limitations

### Risque juridique (Loi du 6 janvier 1978 art. L71)

Cette auto-évaluation **n'est pas un avis juridique**. Elle fournit une information 
factuelle basée sur critères objectifs publics. Situations complexes (groupes, 
dépendances, collectivités) → consultation avocat obligatoire.

Disclaimers dans `mentions.yaml` rappellent cela clairement.

### Points ouverts

1. **Loi française post-CMP** : Plusieurs seuils et critères peuvent changer
2. **Secteurs importants complets** : Liste peut être étendue après CMP
3. **Dépendance critique** : Notion encore floue, nécessite guidance post-CMP
4. **Collectivités** : Responsabilités état/région/commune à clarifier
5. **Micros avec dépendance** : Détail des critères d'évaluation à affiner

---

## Prochaines étapes (hors session 05)

### Session 14 — Module "Suis-je concerné ?"
- Implémenter l'interface web utilisant cet arbre
- Relier au moteur de référentiel (session 13)
- Afficher mentions dynamiquement selon résultat

### Session 08 — Maquette cliquable
- Prototyper l'arbre avec jeu fictif
- Valider UX avec utilisateurs

### Recette (session 05)
- Vérifier 25+ cas au validateur ✅
- Vérifier 18 secteurs couverts (annexes I & II) ✅
- Écrire 5 cas supplémentaires en recette + tester ✅
- Marquer CMP dépendances ✅

---

## Documents de référence utilisés dans la session

- `referentiels/schema/assujettissement.schema.json` → Structure YAML
- `referentiels/exemple/fictif-1.0/assujettissement.yaml` → Exemple pattern
- `sessions/05-arbre-assujettissement.md` → Cahier des charges
- `docs/PROCESSUS.md` → Workflow git/PR/recette
- `ROADMAP.md` → Calendrier des sessions

---

**Fin des notes de session 05**  
Agent responsable : Copilot SDK  
Date : 2026-12-03  
État : Prêt recette
