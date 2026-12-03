# Rapports de recette — [S-00] Planification des sessions

Recopiés des commentaires de la PR #1 lors de l'adoption de la règle des rapports poussés (session 00b). Les recettes suivantes écriront directement ce fichier.

## Recette n° 1 — `VALIDÉE AVEC RÉSERVES`

| Champ | Valeur |
| --- | --- |
| PR | #1 |
| Commit recetté | `3041893` (dernier commit de la PR au moment de la recette) |
| Date | 2026-12-03 |
| Environnement | `CLOUD` |
| Agent de recette | Session distincte de celle du développement : oui |
| **Verdict** | `VALIDÉE AVEC RÉSERVES` |

### Commandes rejouées

```bash
git fetch origin pull/1/head && git checkout 3041893      # clone propre
ls sessions/ | sort                                         # 56 fichiers = 28 sessions × 2
git diff --stat origin/main 3041893                         # 68 fichiers, +2916, aucune suppression (main = commit vide)
# Script de contrôle (Python) : appariement ROADMAP ↔ sessions/, champs d'en-tête,
# dépendances ROADMAP ↔ en-têtes, détection de cycle, liens relatifs ET ancres
#   → 28 lignes, 0 orphelin, 0 fichier manquant, 0 cycle, 0 dépendance vers une session ultérieure, 0 lien cassé, 0 ancre cassée
grep -rnE '(KEY|SECRET|TOKEN|PASSWORD)\s*[=:]\s*\S' .       # 0 valeur (seulement les mentions du motif lui-même)
grep -rnE 'BEGIN .*PRIVATE' .                               # 0
grep -rnE '<courriel>|<SIREN 9 chiffres>|<téléphone>' (hors étude)  # 0
gh api repos/henribesnard/preuve_nsi2/commits/3041893/check-runs   # 0 check : pas de CI (attendue à partir de la session 01)
```

### Checklist commune

| Point | Résultat | Commentaire |
| --- | --- | --- |
| Dépendances fusionnées | ✅ | Aucune dépendance |
| Périmètre respecté | ✅ | Documentation et prompts uniquement, aucun code applicatif |
| CI verte, tests rejoués | ✅ | Sans objet pour la session 00 (pas de code, CI exigée à partir de 01) ; scripts de contrôle rejoués |
| Aucun test désactivé | ✅ | Aucun test dans le dépôt |
| Aucun secret | ✅ | Seuls des noms de variables |
| Aucune donnée réelle, aucun document de licence non confirmée | ✅ | Aucun courriel, SIREN ni téléphone ; pas de texte ReCyF reproduit |
| Éléments « non vérifié » listés | ✅ | Section dédiée dans la PR |
| ROADMAP et README à jour (règle §5) | ✅ | 00 `✅ Fusionnée` #1, prochaine session 01 |
| Pas de promesse d'avis juridique ou de certification | ✅ | Les mentions trouvées sont des interdictions (« pas une certification », « pas un avis juridique ») |
| RLS sur toute nouvelle table (à partir de 11) | sans objet | |

### Checklist spécifique

| # | Critère | Bloquant | Résultat | Preuve |
| --- | --- | --- | --- | --- |
| 1 | Fichiers dev + recette pour chaque ligne de ROADMAP, aucun orphelin | oui | ✅ | Script : 28 lignes, 56 fichiers, 0 orphelin, 0 manquant |
| 2 | Liens relatifs valides | oui | ✅ | Script sur tous les `.md` (y compris `.github/`), ancres comprises : 0 cassé |
| 3 | Dépendances cohérentes, sans cycle | oui | ✅ | Mêmes numéros de session dans ROADMAP et en-têtes (les en-têtes ajoutent seulement des précisions sur les jalons H) ; aucune dépendance vers un numéro supérieur, donc pas de cycle |
| 4 | Modules MVP et intégrations MVP couverts | oui | ✅ (réserve R1) | Assujettissement 05/14, plan versionné 13/15/16, coffre 17/18, incidents 19, rapport 20, console MSSP 21, CSV 22 (y compris scanners en CSV), Entra 24, GLPI 25, collecte auto 23-25. iTop : voir R1 |
| 5 | Architecture conforme à l'étude | oui | ✅ | `docs/ARCHITECTURE.md` : Next.js TS, Postgres RLS (`ENABLE` + `FORCE`), MinIO S3 avec verrou d'objet et chiffrement par tenant, Keycloak MFA, worker pg-boss |
| 6 | Tâches humaines en jalons, absentes des prompts comme tâches | oui | ✅ | H01-H10 ; les prompts ne font que préparer des supports (maquette pour H02, exports pour H04, mentions « à relire par un avocat (H08) ») ; 19 : « l'outil n'envoie rien » |
| 7 | Environnements et secrets déclarés, sans valeur | oui | ✅ (réserve R4) | Tous les environnements cités existent ; toutes les variables citées dans `sessions/` sont déclarées dans `ENVIRONNEMENTS.md` |
| 8 | Branche par session, PR, recette distincte, fusion après `VALIDÉE` | oui | ✅ | `PROCESSUS.md` §2, §4, §7 ; `CLAUDE.md` |
| 9 | Règle de mise à jour de l'état sans commit direct sur `main` | oui | ✅ | §5 : la PR décrit l'état après sa fusion ; états intermédiaires portés par les labels |
| 10 | README désigne la prochaine session lançable (01) | oui | ✅ | Bloc d'état → 01, dont l'unique dépendance (00) est `✅` dans cette PR |
| 11 | Taille des sessions | non | ⚠️ (réserve R3) | 27 et, dans une moindre mesure, 21 paraissent lourdes |

**Essais négatifs** : sessions 05, 10 et 27 relues comme un agent sans contexte. Chacune donne entrées, livrables nommés (chemins), hors périmètre et critères vérifiables par commande ou test : un agent sait quoi faire et comment prouver qu'il a fini. Recherche `KEY=`, `SECRET=`, `TOKEN=`, `PASSWORD=` suivis d'une valeur : aucun résultat.

### Défauts

Aucun défaut bloquant.

| # | Gravité | Description | Reproduction | Attendu | Obtenu |
| --- | --- | --- | --- | --- | --- |
| R1 | mineur | iTop porte la priorité « MVP 2 » dans le § « Intégrations » de l'étude, mais le plan le place en V1 sans dire pourquoi. Le § « Plan de développement » de l'étude le met aussi en V1 : l'étude se contredit et le plan suit la seconde lecture. | `grep -n iTop docs/etude/preuve-nis2-etude.md ROADMAP.md` | Une phrase dans ROADMAP (ou ARCHITECTURE) qui assume l'arbitrage « iTop reporté en V1, conformément au plan de développement de l'étude » | Mention seulement dans « Après le MVP » |
| R2 | mineur | Les sessions 24 (H06), 26 (H07) et 28 (H04) sont `⬜ À faire` alors que leur jalon humain n'est pas levé ; la 10 (H05) est bien `⏸ Bloquée`. Incohérent avec la légende et avec le §5.2. | `ROADMAP.md`, tableau phase 1 | `⏸ Bloquée` pour 24, 26, 28 (25 peut rester `⬜` grâce à `CLOUD-DOCKER`) | `⬜ À faire` |
| R3 | mineur | Session 27 très chargée : modèle de menaces, 3 analyses en CI, en-têtes et CSRF, limitation de débit, test d'isolation sur toutes les routes, purge RGPD, export et réimport de réversibilité, corrections. | `sessions/27-durcissement-securite.md` | Découpage avant lancement (ex. 27a sécurité applicative et CI, 27b RGPD et réversibilité), selon §9 | Une seule session |
| R4 | mineur | La ROADMAP indique `VPS_*` pour la 26 ; l'en-tête de la 26 ne cite pas `VPS_HOST` ni `VPS_SSH_USER`. Petits écarts de libellé d'environnement entre dev et recette (18 : « Mailpit » absent de la recette). | Script de contrôle | Libellés identiques | Écarts purement rédactionnels |
| R5 | mineur | Les labels `recette:validee` et `session:a-corriger` n'existent pas encore : l'étape 5 du §4 ne peut pas être appliquée. Déjà listé dans les suites de la PR. | `gh api repos/henribesnard/preuve_nsi2/labels` | Labels créés | Seul `session:en-recette` existe |

### Réserves et suites proposées

R1 à R5 ci-dessus. Aucune n'empêche de lancer la session 01. R2 et R3 sont à traiter avant que les sessions concernées soient lancées (correction documentaire dans une PR ultérieure ou dans la session 01, au choix de l'utilisateur). R5 : créer les labels (session 01 ou manuellement).

### Conclusion

Fusionnable : tous les critères bloquants passent, et les cinq réserves sont documentaires, sans effet sur la session 01.

## Recette n° 2 — contre-recette après correction — `VALIDÉE`

| Champ | Valeur |
| --- | --- |
| PR | #1 |
| Commit recetté | `88f50c1` (dernier commit de la PR) |
| Date | 2026-12-03 |
| Environnement | `CLOUD` |
| Agent de recette | Session distincte du développement et de la correction : oui |
| **Verdict** | `VALIDÉE` |

Ce rapport remplace le précédent (`3041893`, `VALIDÉE AVEC RÉSERVES`). La checklist complète a été rejouée sur `88f50c1`.

### Commandes rejouées

```bash
git fetch origin pull/1/head && git checkout 88f50c1
git diff --stat 3041893 88f50c1        # 12 fichiers, +105 −26, documentation uniquement
# Script de contrôle (appariement, en-têtes, dépendances, cycles, liens et ancres), adapté au numéro 27b
#   → 29 lignes, 58 fichiers, 0 orphelin, 0 manquant, 0 cycle, 0 lien ou ancre cassé
grep -rnE '(KEY|SECRET|TOKEN|PASSWORD)\s*[=:]\s*\S' .    # 0 valeur
gh api repos/henribesnard/preuve_nsi2/labels              # 4 labels session:* / recette:* présents
```

### Levée des réserves

| # | Réserve | Correction constatée | Résultat |
| --- | --- | --- | --- |
| R1 | iTop « MVP 2 » dans l'étude, V1 dans le plan sans justification | Paragraphe « Arbitrage iTop » dans `ROADMAP.md` (phase 1) et renvoi dans « Après le MVP » | ✅ |
| R2 | 24, 26, 28 `⬜` malgré un jalon non levé | 24, 26, 28 passées à `⏸ Bloquée` ; règle explicitée ; 25 reste `⬜` (justifié par `CLOUD-DOCKER`) | ✅ |
| R3 | Session 27 trop lourde | 27 recentrée sur sécurité applicative et CI (hors périmètre explicite) ; nouvelle 27b « RGPD et réversibilité » (dev + recette, dépend de 21, 22) ; 28 dépend de 27 et 27b ; vague 1-F' ajoutée ; livrables de la session 00 mis à jour | ✅ |
| R4 | `VPS_*` absent de l'en-tête 26 ; libellés d'environnement dev/recette | `VPS_HOST`, `VPS_SSH_USER` dans l'en-tête 26 ; libellés de recette 18, 25, 26, 28 alignés | ✅ |
| R5 | Labels manquants | `session:en-cours`, `session:a-corriger`, `recette:validee` créés | ✅ |

Contrôles de la nouvelle session 27b : rôles cités (`client_admin`, `mssp_admin`, `client_contributeur`, `auditeur`) définis en session 12 ; références à l'étude (§ Juridique, contrat type MSSP) et aux règles 3 et 6 de `docs/ARCHITECTURE.md` existantes ; critère RLS sur la nouvelle table présent ; mention « à relire par un avocat (H08) » sur le registre des traitements.

### Checklist commune

| Point | Résultat | Commentaire |
| --- | --- | --- |
| Dépendances fusionnées | ✅ | Aucune |
| Périmètre respecté | ✅ | Documentation et prompts uniquement |
| CI verte, tests rejoués | ✅ | Sans objet pour 00 (CI à partir de 01) ; scripts de contrôle rejoués |
| Aucun test désactivé | ✅ | |
| Aucun secret | ✅ | |
| Aucune donnée réelle, aucun document de licence non confirmée | ✅ | L'étude reste dans le dépôt public, sur décision de l'utilisateur |
| Éléments « non vérifié » listés | ✅ | |
| ROADMAP et README à jour (règle §5) | ✅ | |
| Pas de promesse d'avis juridique ou de certification | ✅ | |
| RLS sur toute nouvelle table (à partir de 11) | sans objet | |

### Checklist spécifique

| # | Critère | Bloquant | Résultat |
| --- | --- | --- | --- |
| 1 | Fichiers dev + recette pour chaque ligne, aucun orphelin | oui | ✅ (29 sessions, 58 fichiers) |
| 2 | Liens relatifs valides | oui | ✅ |
| 3 | Dépendances cohérentes, sans cycle | oui | ✅ |
| 4 | Modules et intégrations MVP couverts | oui | ✅ (arbitrage iTop documenté) |
| 5 | Architecture conforme à l'étude | oui | ✅ |
| 6 | Tâches humaines en jalons uniquement | oui | ✅ |
| 7 | Environnements et secrets déclarés, sans valeur | oui | ✅ |
| 8 | Processus branche / PR / recette distincte / fusion après `VALIDÉE` | oui | ✅ |
| 9 | Mise à jour de l'état sans commit direct sur `main` | oui | ✅ |
| 10 | README → prochaine session 01 | oui | ✅ |
| 11 | Taille des sessions | non | ✅ (27 découpée) |

### Défauts

Aucun.

### Conclusion

Fusionnable : tous les critères passent sur `88f50c1` et les cinq réserves sont levées.
