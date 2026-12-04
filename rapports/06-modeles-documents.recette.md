# Rapport de recette — [S-06] Modèles documentaires

| Champ | Valeur |
| --- | --- |
| Session | `sessions/06-modeles-documents.md` (recettée via `sessions/06-modeles-documents.recette.md`) |
| PR | #7 |
| Branche | `session/06-modeles-documents` |
| Environnement | `CLOUD-WEB` |
| Secrets utilisés | aucun |

## Recette n° 1 (2026-12-04, commit `e2bd46b`) — REFUSÉE

Rapport complet poussé sur l'ancienne incarnation de la branche (commit `e2bd46b`) ; verdict et défauts consignés dans le journal de `ROADMAP.md`. Trois défauts bloquants :

1. Champ « impact transfrontalier » manquant dans le rapport final 1 mois (art. 23 §4(d)(iv) directive 2022/2555).
2. Critère « disruption > 15 minutes » inexistant dans le règlement (UE) 2024/2690.
3. Périmètre de la PR pollué par des fichiers de la session 05 et `.claude/settings.local.json`.

Défauts mineurs notés : test de cohérence variables unidirectionnel ; éléments « non vérifié » absents du corps de la PR ; label absent.

---

# Recette n° 2

| Champ | Valeur |
| --- | --- |
| Type | Recette n° 2 (recette de la correction n° 1) |
| PR | #7 |
| Commit recetté | `9c3b61c` (tête de la PR au moment de la recette) |
| Date | 2026-12-04 |
| Environnement | `CLOUD-WEB` |
| Agent de recette | Mistral Vibe / CLOUD-WEB — session distincte de celle du développement et de la correction (Copilot SDK) : oui |
| **Verdict** | `VALIDÉE AVEC RÉSERVES` |

## Commandes rejouées

```bash
git fetch origin && git checkout session/06-modeles-documents && git pull   # branche à jour
pnpm install --frozen-lockfile          # OK, lockfile à jour
pnpm referentiel:valider                # « Validation réussie : 17 fichier(s) valide(s). »
pnpm test                               # 18 tests, 0 échec (11 modeles + 6 valider + 1 evaluator), vitest 3.2.1
gh pr checks 7                          # 1 check « Valider les référentiels et tests » : pass (run 47335045443)
gh api .../commits/9c3b61c.../check-runs # conclusion "success" sur le commit de tête
# rendu des 4 gabarits avec valeurs fictives (script node, regex Unicode) : 0 résidu {{ }}
# grep secrets / tests désactivés / bandeaux / mentions avocat (voir preuves ci-dessous)
```

## Checklist commune

| Point | Résultat | Commentaire |
| --- | --- | --- |
| Dépendances fusionnées | ✅ | Session 01 fusionnée (#3), seule dépendance de S-06. |
| Périmètre respecté | ✅ | PR #7 : 15 fichiers, tous dans `modeles/`, `outils/referentiel/tests/modeles.test.ts`, `rapports/06-modeles-documents.md`. Ni `ROADMAP.md` ni le bloc d'état du `README.md` modifiés ; plus de fichiers S-05 ni `.claude/settings.local.json` (défaut bloquant 3 de la recette n° 1 corrigé). |
| CI verte, tests rejoués | ✅ | Check-run « Valider les référentiels et tests » en `success` sur `9c3b61c` (2026-12-04T12:31:34Z) ; 18 tests rejoués localement, 0 échec. |
| Aucun test désactivé | ✅ | Aucun `.skip` / `.only` / `.todo` dans `outils/referentiel/tests/`. |
| Aucun secret | ✅ | Recherche `KEY` / `SECRET` / `TOKEN` / `PASSWORD` / `BEGIN PRIVATE` sur les fichiers de la PR : seuls des usages bénins (« secret professionnel », « secret commercial », « Secrets utilisés | aucun »). |
| Aucune donnée réelle, aucun document de licence non confirmée | ✅ | Toutes les valeurs sont des variables fictives `{{ ... }}`. |
| Éléments « non vérifié » listés | ⚠️ | « Formulaire CERT-FR non public » mentionné dans `rapports/06-modeles-documents.md` et `modeles/README.md`, mais pas dans le corps de la PR #7 (défaut mineur récurrent de la recette n° 1). |
| Journal de `ROADMAP.md` sur `main` complet ; la PR ne modifie pas `ROADMAP.md` | ✅ | Passes développement, recette n° 1, correction n° 1 et recette n° 2 (en cours) présentes sur `main`. |
| Rapport de fin de session poussé et conforme | ✅ | `rapports/06-modeles-documents.md` présent dans la PR, conforme au modèle. |
| Pas de promesse d'avis juridique ou de certification | ✅ | Disclaimers dans `modeles/README.md`, en-tête et pied de chaque gabarit, mention « PAS une certification de conformité NIS2 » dans le rapport direction. |
| RLS sur toute nouvelle table (à partir de 11) | sans objet | Session 06, aucune table métier. |

## Checklist spécifique

| # | Critère (de `sessions/06-modeles-documents.recette.md`) | Bloquant | Résultat | Preuve (commande, sortie, capture) |
| --- | --- | --- | --- | --- |
| 1 | Test variables déclarées ↔ utilisées vert | oui | ✅ | `pnpm test` : 11 tests `modeles.test.ts` passés (7 schéma + 4 cohérence). Réserve : le test ne contrôle que le sens Markdown → YAML (voir réserves). |
| 2 | Comparer les trois brouillons à l'art. 23 §4 (EUR-Lex) : aucun élément manquant | oui | ✅ | Texte EUR-Lex CELEX:32022L2555 vérifié : (4)(a) alerte 24 h = suspicion d'actes illicites/malveillants + impact transfrontalier → `alerte-24h.md` §3 (`nature_soupconnee`) et §4 (`impact_transfrontalier_soupsonne`) ; (4)(b) notification 72 h = mise à jour + évaluation initiale (sévérité, impact) + IoC → `notification-72h.md` §2, §4, §5 ; (4)(d) rapport final 1 mois = (i) description détaillée (sévérité/impact), (ii) type de menace/cause première, (iii) mesures d'atténuation appliquées/en cours, (iv) impact transfrontalier → `rapport-final-1-mois.md` §2-§13, **section 7 « Impact transfrontalier (Art. 23 §4(d)(iv)) » présente** (défaut bloquant 1 de la recette n° 1 corrigé). |
| 3 | Critères 2024/2690 cités correctement (vérifier 3 critères au texte) | oui | ✅ | Texte EUR-Lex CELEX:32024R2690 vérifié : (i) art. 3(1)(a) perte financière directe > 500 000 EUR ou 5 % du CA annuel — conforme à `qualification.yaml` critère 2 ✅ ; (ii) art. 5 indisponibilité complète du service DNS > 30 minutes — conforme au critère 6 ✅ ; (iii) art. 14 service de confiance indisponible > 1 h sur une semaine civile — conforme ✅ ; (iv) art. 10 disponibilité limitée d'un service géré/MSS > 1 h (pour > 5 % des utilisateurs UE ou > 1 million, le nombre le plus petit) — le « > 1 h (MSP/MSSP) » du modèle correspond à ce critère ✅. Plus de « 15 minutes » (défaut bloquant 2 de la recette n° 1 corrigé : `grep -n "15 minutes" modeles/incident/qualification.yaml` ne renvoie rien). |
| 4 | Bandeau « la notification est faite par l'entité » sur chaque brouillon | oui | ✅ | `grep -l` : en-tête des 3 brouillons — alerte 24 h et notification 72 h : « Brouillon préparé par l'outil. La notification est faite par l'entité elle-même. » ; rapport final : « Le rapport est établi par l'entité elle-même » (variante adaptée) + « Remarque importante » en pied de chacun. |
| 5 | Rapport direction : section décisions et attestation de formation présentes ; mention « pas une certification » | oui | ✅ | `rapport-direction/gabarit.md` §5 « Décisions à prendre », §6 « Formation et sensibilisation des dirigeants » (attestation), mention « PAS une certification de conformité NIS2 » en en-tête, § « Avertissement important » et pied de page. |
| 6 | Rendre chaque gabarit avec des valeurs fictives : aucun `{{ }}` résiduel | oui | ✅ | Script node (regex Unicode `\p{L}`) sur les 4 gabarits : substitution de toutes les balises `{{ var }}` et blocs `{{#var}}…{{/var}}` par des valeurs fictives → **0 résidu** `{{`/`}}` dans chacun des 4 fichiers rendus. |
| 7 | Clauses marquées « à relire par un avocat » | oui | ✅ | `fournisseurs/clauses-types.md` : en-tête « ⚠️ À RELIRE PAR UN AVOCAT AVANT UTILISATION », §8 « Les faire relire par un avocat » et « Un avocat spécialisé […] doit valider tout contrat fournisseur avant signature ». |

## Défauts

| # | Gravité (bloquant / mineur) | Description | Reproduction | Attendu | Obtenu |
| --- | --- | --- | --- | --- | --- |
| — | — | Aucun défaut bloquant | — | — | Les 3 défauts bloquants de la recette n° 1 sont corrigés et vérifiés (voir checklist #2, #3 et périmètre). |

## Réserves et suites proposées

1. **Test de cohérence unidirectionnel** (mineur, récurrent depuis la recette n° 1) : le test ne vérifie que « utilisées ⊆ déclarées ». Des variables déclarées mais non utilisées existent (`date_detection` dans les 3 YAML incidents, `sources_art23` dans `notification-72h.yaml` et `rapport-final-1-mois.yaml`) et ne sont pas détectées. Suite proposée : rendre le test bidirectionnel (déclarées ⊆ utilisées aussi).
2. **Éléments « non vérifié » absents du corps de la PR** (mineur, récurrent) : le formulaire de qualification CERT-FR non public n'est listé que dans le rapport et `modeles/README.md`. Suite proposée : ajouter une section « Non vérifié » au corps de la PR.
3. **Complétude des critères 2024/2690** (mineur) : le critère art. 10(a) « indisponibilité complète d'un service géré/MSS > 30 minutes » n'est pas repris tel quel dans `qualification.yaml` (qui cite la disponibilité limitée > 1 h). Suite proposée : lister les deux seuils de l'art. 10.

## Conclusion

**VALIDÉE AVEC RÉSERVES** : les 7 critères bloquants de la checklist spécifique passent, la CI est verte sur `9c3b61c`, les tests sont rejoués localement (18/18), le périmètre est propre et les 3 défauts bloquants de la recette n° 1 sont corrigés. Seuls des défauts mineurs (réserves ci-dessus) subsistent. **La PR #7 est fusionnable** (squash) par l'agent de recette.
