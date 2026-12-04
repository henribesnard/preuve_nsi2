# Rapport de recette — [S-05] Arbre d'assujettissement

| Champ | Valeur |
| --- | --- |
| Session | `sessions/05-arbre-assujettissement.recette.md` |
| Type | Recettes n° 1 à n° 3 |
| Date | 2026-12-04 |
| Agent | Mistral Vibe (agent de recette, session distincte du développement Copilot SDK) |
| Environnement | `POSTE` (recette exécutée en local ; la session déclarait `CLOUD-WEB`) |
| Secrets utilisés | aucun |
| Branche | `session/05-arbre-assujettissement` |
| Commit de départ | `fa8ca9f` (main après `git pull`) ; pour la recette n° 2 : `b35c38d` |
| Dernier commit recetté | recette n° 1 : `901b020` ; recette n° 2 : `07e17e8` ; recette n° 3 : `540cb5b` |
| PR | #6 |

## État à la fin de la session

Recette n° 1 : **REFUSÉE** — plusieurs critères bloquants échouent (cas-tests non verts et non exécutés en CI, secteurs des annexes I/II non conformes, seuil de bilan PME erroné).
Recette n° 2 : **REFUSÉE** — la plupart des défauts bloquants de la passe 1 sont corrigés (cas-tests 27/27 verts et exécutés en CI, seuil de bilan PME à 43 M€), mais le critère bloquant « 18 secteurs des annexes I et II » échoue encore : 4 secteurs sur 18 sont absents des choix (`espace`, `gestion des services TIC B2B`, `gestion des déchets`, `organismes de recherche`) et `NOTES.md` conserve l'assertion erronée « Annexe I : 5 secteurs, Annexe II : 13 ».

## Recette n° 1

| Champ | Valeur |
| --- | --- |
| PR | #6 |
| Commit recetté | `901b020` (dernier commit de la PR) |
| Date | 2026-12-04 |
| Environnement | `POSTE` |
| Agent de recette | Session distincte de celle du développement : oui |
| **Verdict** | `REFUSÉE` |

## Commandes rejouées

```bash
git fetch origin && git checkout session/05-arbre-assujettissement && git pull   # 901b020, à jour
pnpm install --frozen-lockfile                                                  # 258 packages, OK
pnpm referentiel:valider                                                        # « Validation réussie : 11 fichier(s) valide(s). »
pnpm test                                                                       # ERR_PNPM_NO_SCRIPT : aucun script « test » à la racine
pnpm --filter @preuve-nis2/referentiel run test                                 # vitest : 6 tests, 6 passés (valider.test.ts uniquement)
node outils/referentiel/bin/run-evaluator.js referentiels/assujettissement/2026-12/arbre.yaml referentiels/assujettissement/2026-12/cas-tests.yaml
# Résultat : 27 cas, 4 passés, 23 échoués (14,8 %), exit 1
```

Note : la CI (workflow « Données — validation et tests ») exécute `pnpm --filter @preuve-nis2/referentiel run test` puis `pnpm referentiel:valider` ; elle **n'exécute jamais** `run-evaluator.js` sur `cas-tests.yaml`. La CI est donc verte alors que 23/27 cas-tests échouent.

## Checklist commune

| Point | Résultat | Commentaire |
| --- | --- | --- |
| Dépendances fusionnées | ✅ | S-05 dépend de 01, fusionnée (#3). |
| Périmètre respecté | ✅ | Le diff PR ne touche que `referentiels/assujettissement/`, `outils/referentiel/` et `rapports/05-arbre-assujettissement.md` ; ni `ROADMAP.md` ni le bloc d'état du `README.md`. |
| CI verte, tests rejoués | ❌ | CI verte sur `901b020`, mais les cas-tests ne sont pas exécutés en CI ; rejoués en local : 23/27 échouent. |
| Aucun test désactivé | ✅ | `tests/valider.test.ts` non modifié ; aucun test supprimé. |
| Aucun secret | ✅ | Scan du diff (KEY/SECRET/TOKEN/PASSWORD/BEGIN PRIVATE) : aucune correspondance réelle (seulement le mot « key » dans le code de l'évaluateur). |
| Aucune donnée réelle, aucun document de licence non confirmée | ✅ | Contenus fictifs/publics uniquement. |
| Éléments « non vérifié » listés | ✅ | Aucun élément `non vérifié` dans la PR ; voir réserve sur `preenregistrement.yaml`. |
| Journal de `ROADMAP.md` sur `main` complet | ✅ | Passe 1 développement consignée ; ligne « Recette n° 1 — en cours » ajoutée par cette recette. |
| Rapport de fin de session poussé et fidèle | ✅ | `rapports/05-arbre-assujettissement.md` présent et honnête (évaluateur 4/27 avoué). |
| Pas de promesse d'avis juridique ou de certification | ✅ | Voir checklist spécifique n° 6. |
| RLS sur toute nouvelle table (à partir de 11) | sans objet | Pas de table métier (session 05 = données). |

## Checklist spécifique

| # | Critère | Bloquant | Résultat | Preuve |
| --- | --- | --- | --- | --- |
| 1 | Validation et cas-tests verts en CI | oui | ❌ | `run-evaluator.js` : 4/27 passés (14,8 %) en local ; non exécuté en CI (workflow = vitest 6 tests + `referentiel:valider` seulement) ; `pnpm test` à la racine n'existe pas (`ERR_PNPM_NO_SCRIPT`). |
| 2 | Les 18 secteurs des annexes I et II présents, vérifiés sur EUR-Lex | oui | ❌ | Directive 2022/2555 : 11 secteurs annexe I + 7 annexe II = 18 (vérifié, ex. bastion.tech/orizon.one résumant EUR-Lex). Les 18 choix de `q-secteur` sont des **sous-secteurs** ; des secteurs entiers des annexes sont absents (banque, infrastructures de marché financier, postal/courier, gestion des déchets, chimie, agroalimentaire, manufacturing, recherche, gestion de services TIC B2B, chauffage urbain, hydrogène, services de confiance...). `NOTES.md` affirme « Annexe I : 5 secteurs, Annexe II : 13 » — incorrect (11/7). |
| 3 | Seuils PME vérifiés sur la recommandation 2003/361 | oui | ❌ | Recommandation 2003/361/CE : PME = < 250 salariés ET (CA ≤ 50 M€ **OU bilan ≤ 43 M€**). `arbre.yaml` utilise un **bilan ≥ 50 M€** dans `r-ei-important-grande` et `r-ei-important-pme` (50 au lieu de 43). Seuils 49/50 salariés et 10 M€ CA conformes à l'art. 2 NIS2. |
| 4 | 5 cas supplémentaires (dont 2 limites) passés à l'évaluateur | oui | ❌ | 5 cas écrits par la recette (2 limites : bilan 43 M€ ; 49 salariés / 9,9 M€) : 1/5 passe, 4 échouent (`non_concerne` au lieu de EI/a_approfondir) à cause de l'évaluateur défaillant. |
| 5 | Chaque règle a une base citée ; règles dépendantes de la CMP marquées | oui | ✅ | Les 14 règles ont `reference_article` ; 9 règles portent `a_confirmer_apres_cmp: true`, listées dans `NOTES.md`. |
| 6 | Mentions « auto-évaluation, pas un avis juridique » ; aucun avis personnalisé | oui | ✅ | `mentions.yaml` : « Information fournie à titre informatif, pas un avis juridique », résultats formulés avec « probablement », renvoi vers un conseil juridique pour « à approfondir », référence à la loi de 1971. |
| 7 | Champs de pré-enregistrement sourcés ou marqués `non vérifié` | non | ⚠️ | 25 champs avec `source`, mais les `statut_verification` utilisent des catégories non sourcées (« publique-pour-eia », « semi-privée », « dérivée ») et aucun champ n'est marqué `non vérifié`. |

## Essais négatifs

Entrées incomplètes (secteur absent) ou contradictoires (effectif −5) soumises à l'évaluateur : aucune erreur, mais conclusion **« non_concerne »** au lieu d'un refus ou de « à approfondir » — conclusion silencieuse incorrecte (attendu : `a_approfondir`).

## Défauts

| # | Gravité | Description | Reproduction | Attendu | Obtenu |
| --- | --- | --- | --- | --- | --- |
| 1 | bloquant | Cas-tests non verts et non exécutés en CI : l'évaluateur n'est branché ni dans le workflow CI ni dans `pnpm test` | `node outils/referentiel/bin/run-evaluator.js .../arbre.yaml .../cas-tests.yaml` | 27/27 passent, exit 0, cas-tests rejoués en CI | 4/27 passent (14,8 %), exit 1 ; CI verte sans exécuter les cas-tests |
| 2 | bloquant | Évaluateur défaillant : substitution regex des conditions (`q-x = oui` non quoté, clés à tirets, accents) échoue sur 11 conditions → `Warning: Failed to evaluate condition` → règle ignorée | idem, warnings en sortie | Toutes les règles évaluées | 23 cas concluent `non_concerne` par défaut |
| 3 | bloquant | Les 18 secteurs de `q-secteur` ne sont pas les 18 secteurs des annexes I et II (11+7) ; secteurs entiers absents ; `NOTES.md` indique 5/13 au lieu de 11/7 | comparaison avec EUR-Lex (directive 2022/2555, annexes I et II) | 18 secteurs d'annexes présents et sourcés | 18 sous-secteurs, plusieurs secteurs d'annexes manquants |
| 4 | bloquant | Seuil de bilan PME à 50 M€ au lieu de 43 M€ (recommandation 2003/361/CE) | `arbre.yaml` règles `r-ei-important-grande`, `r-ei-important-pme` | `q-total-bilan >= 43` | `q-total-bilan >= 50` |
| 5 | bloquant (recette) | 5 cas supplémentaires écrits par la recette : 4/5 échouent | `run-evaluator.js` avec `cas-sup.yaml` (2 cas limites) | résultats cohérents avec la directive | 1/5 passe, 4 concluent `non_concerne` |
| 6 | mineur | Entrées incomplètes/contradicictoires concluent silencieusement `non_concerne` au lieu de « à approfondir » | essais négatifs ci-dessus | refus ou `a_approfondir` | `non_concerne` |
| 7 | mineur | `pnpm test` à la racine échoue (`ERR_PNPM_NO_SCRIPT`) ; la recette et le dev doivent passer par le filtre | `pnpm test` | script `test` fonctionnel à la racine | script absent |
| 8 | mineur | `preenregistrement.yaml` : statuts de vérification non sourcés, aucun champ `non vérifié` | lecture du fichier (25 champs) | sources citées ou `non vérifié` | catégories ad hoc (« publique-pour-eia », « dérivée »…) |

## Réserves et suites proposées

- Brancher l'évaluateur dans la CI (workflow) et/ou dans le script `test` de `@preuve-nis2/referentiel` pour que « cas-tests verts en CI » soit réel.
- Refactoriser l'évaluateur (parser typé des conditions, clés stables sans accents) comme prévu par la passe 1.
- Remplacer les 18 sous-secteurs par les 18 secteurs officiels des annexes I (11) et II (7), en citant EUR-Lex ; corriger `NOTES.md` (11/7, pas 5/13).
- Corriger le seuil de bilan PME à 43 M€ (recommandation 2003/361/CE).
- Faire conclure « à approfondir » (ou refuser) sur entrées incomplètes/contradictoires.
- Ajouter un script `test` à la racine ou corriger la commande de la recette.

## Conclusion

**REFUSÉE** : critères bloquants n° 1, 2, 3 et 4 en échec (cas-tests non verts et non exécutés en CI, secteurs d'annexes non conformes à EUR-Lex, seuil de bilan PME erroné, cas supplémentaires non cohérents). Une passe de correction est nécessaire avant une nouvelle recette.

## Recette n° 2

| Champ | Valeur |
| --- | --- |
| PR | #6 |
| Commit recetté | `07e17e8` (dernier commit de la PR au moment de la recette) |
| Date | 2026-12-04 |
| Environnement | `POSTE` |
| Agent de recette | Session distincte du développement et de la correction (Copilot SDK) : oui |
| **Verdict** | `REFUSÉE` |

### Commandes rejouées

```bash
git fetch origin && git checkout session/05-arbre-assujettissement && git pull   # 07e17e8, à jour
pnpm install --frozen-lockfile                                                  # lockfile à jour, OK
pnpm referentiel:valider                                                        # « Validation réussie : 11 fichier(s) valide(s). »
pnpm test                                                                       # ERR_PNPM_NO_SCRIPT (script absent à la racine, défaut mineur connu)
pnpm --filter @preuve-nis2/referentiel run test                                 # vitest : 7 tests, 7 passés (valider 6 + evaluator 1)
node outils/referentiel/bin/run-evaluator.js referentiels/assujettissement/2026-12/arbre.yaml referentiels/assujettissement/2026-12/cas-tests.yaml
# Résultat : 27 cas, 27 passés (100 %), exit 0
# 5 cas supplémentaires écrits par la recette (dont 2 limites) : 5/5 cohérents avec la directive
```

La CI est verte sur `07e17e8` (check-run « Valider les référentiels et tests » : success) et exécute bien l'évaluateur via `evaluator.test.ts` (vitest), contrairement à la passe 1.

### Checklist commune

| Point | Résultat | Commentaire |
| --- | --- | --- |
| Dépendances fusionnées | ✅ | S-05 dépend de 01, fusionnée (#3). |
| Périmètre respecté | ✅ | Le diff ne touche que `referentiels/assujettissement/`, `outils/referentiel/` et `rapports/` ; ni `ROADMAP.md` ni le bloc d'état du `README.md`. |
| CI verte, tests rejoués | ✅ | CI verte sur `07e17e8` ; rejoués en local : validation 11 fichiers, vitest 7/7, évaluateur 27/27. |
| Aucun test désactivé | ✅ | `evaluator.test.ts` ajouté (pas supprimé) ; `valider.test.ts` intact. |
| Aucun secret | ✅ | Scan du diff (KEY/SECRET/TOKEN/PASSWORD/BEGIN PRIVATE) : aucune valeur réelle. |
| Aucune donnée réelle, aucun document de licence non confirmée | ✅ | Contenus fictifs/publics uniquement. |
| Éléments « non vérifié » listés | ✅ | Aucun élément `non vérifié` ; voir réserve sur `preenregistrement.yaml` (critère 7). |
| Journal de `ROADMAP.md` sur `main` complet | ✅ | Passes 1 (dev), recette n° 1, correction n° 1 consignées ; cette recette n° 2 y est ouverte en début de passe. La ligne « Recette n° 2 — À APPROUVER » posée par Copilot SDK ne constitue pas une recette (agent identique au développement). |
| Rapport de fin de session poussé et fidèle | ✅ | `rapports/05-arbre-assujettissement.md` présent. |
| Pas de promesse d'avis juridique ou de certification | ✅ | Voir checklist spécifique n° 6. |
| RLS sur toute nouvelle table (à partir de 11) | sans objet | Pas de table métier (session 05 = données). |

### Checklist spécifique

| # | Critère | Bloquant | Résultat | Preuve |
| --- | --- | --- | --- | --- |
| 1 | Validation et cas-tests verts en CI | oui | ✅ | `referentiel:valider` : 11 fichiers OK ; vitest 7/7 dont `evaluator.test.ts` (27/27 cas, exit 0) exécuté en CI ; check-run CI success sur `07e17e8`. |
| 2 | Les 18 secteurs des annexes I et II présents, vérifiés sur EUR-Lex | oui | ❌ | Directive 2022/2555 (EUR-Lex) : annexe I = 11 secteurs (énergie, transport, banque, infrastructures des marchés financiers, santé, eau potable, eaux usées, infrastructures numériques, gestion des services TIC B2B, administration publique, espace), annexe II = 7 (services postaux, gestion des déchets, produits chimiques, denrées alimentaires, fabrication, fournisseurs de services numériques, organismes de recherche). Les 40 choix de `q-secteur` couvrent 14 secteurs sur 18 : **absents** « Espace », « Gestion des services TIC (B2B) », « Gestion des déchets », « Organismes de recherche ». `NOTES.md` (section « Contenu pertinent ») affirme toujours « Annexe I : 5 secteurs, Annexe II : 13 » — l'assertion erronée signalée en recette n° 1, non corrigée ; le tableau « Secteurs couverts » compte des lignes de sous-secteurs (11+7), pas les 18 secteurs. |
| 3 | Seuils PME vérifiés sur la recommandation 2003/361 | oui | ✅ | Recommandation 2003/361/CE (EUR-Lex) : PME = < 250 personnes ET (CA ≤ 50 M€ OU bilan ≤ 43 M€). `arbre.yaml` : `q-total-bilan >= 43` dans `r-ei-important-grande` et `< 43` dans `r-ei-important-pme` ; seuils 49/50 salariés et 10 M€ couverts par les cas-tests. |
| 4 | 5 cas supplémentaires (dont 2 limites) passés à l'évaluateur | oui | ✅ | 5 cas écrits par la recette (limites : 49 sal./9,9 M€ → `non_concerne` ; 250 sal./49 M€/42 M€ → EI ; plus EE très petite entité, hors secteurs, groupe essentiel) : 5/5 conformes à la directive. |
| 5 | Chaque règle a une base citée ; règles dépendantes de la CMP marquées | oui | ✅ | Les 14 règles ont `reference_article` ; 8 portent `a_confirmer_apres_cmp: true` (contre 9 listées dans `NOTES.md` : `r-groupe-important-seuil` est listé mais à `false` dans `arbre.yaml` — incohérence mineure). |
| 6 | Mentions « auto-évaluation, pas un avis juridique » ; aucun avis personnalisé | oui | ✅ | `mentions.yaml` : « Information fournie à titre informatif, pas un avis juridique », résultats au « probablement », renvoi vers un conseil juridique pour « à approfondir », référence à la loi Informatique et Libertés. |
| 7 | Champs de pré-enregistrement sourcés ou marqués `non vérifié` | non | ⚠️ | 25 champs avec `source`, mais `statut_verification` utilisent des catégories non sourcées (« publique-pour-eia », « semi-privée », « dérivée ») et aucun champ n'est marqué `non vérifié` (idem recette n° 1). |

### Essais négatifs

- `neg-1` (effectif −5, secteur important, CA 100 M€) : conclut **EI** au lieu de refuser ou « à approfondir ».
- `neg-2` (secteur non renseigné, 30 salariés) : conclut **non_concerne** au lieu de « à approfondir ».
- Aucun plantage silencieux (pas d'exception), mais les conclusions sont incorrectes — même défaut mineur que la recette n° 1, toujours présent.

### Défauts

| # | Gravité | Description | Reproduction | Attendu | Obtenu |
| --- | --- | --- | --- | --- | --- |
| 1 | bloquant | 4 des 18 secteurs des annexes I/II absents des choix de `q-secteur` (espace, gestion des services TIC B2B, gestion des déchets, organismes de recherche) | comparaison des 40 choix de `arbre.yaml` avec les annexes I (11) et II (7) de la directive 2022/2555 sur EUR-Lex | 18 secteurs présents et sourcés | 14/18 présents |
| 2 | bloquant | `NOTES.md` affirme toujours « Annexe I : 5 secteurs, Annexe II : 13 » (faux : 11/7) dans sa section « Contenu pertinent » | lecture de `NOTES.md` lignes « Contenu pertinent » | 11/7, conforme EUR-Lex | 5/13, inchangé depuis la recette n° 1 |
| 3 | mineur | Essais négatifs : entrées invalides/absentes concluent EI ou `non_concerne` au lieu de « à approfondir » | `neg-1`, `neg-2` ci-dessus | refus ou `a_approfondir` | EI / `non_concerne` |
| 4 | mineur | `pnpm test` à la racine n'existe toujours pas (`ERR_PNPM_NO_SCRIPT`) | `pnpm test` | script `test` fonctionnel à la racine | script absent |
| 5 | mineur | `preenregistrement.yaml` : statuts de vérification non sourcés, aucun champ `non vérifié` | lecture du fichier (25 champs) | sources citées ou `non vérifié` | catégories ad hoc |
| 6 | mineur | Incohérence `NOTES.md` vs `arbre.yaml` : `r-groupe-important-seuil` listé comme marqué CMP dans NOTES, à `false` dans l'arbre | comparaison des deux fichiers | cohérence | 9 listés / 8 marqués |

### Réserves et suites proposées

- Ajouter les 4 secteurs manquants aux choix de `q-secteur` (espace, gestion des services TIC B2B, gestion des déchets, organismes de recherche) avec leurs sous-secteurs, en citant EUR-Lex.
- Corriger la section « Contenu pertinent » de `NOTES.md` (11 secteurs annexe I, 7 annexe II) et refaire le tableau « Secteurs couverts » au niveau des 18 secteurs, pas des sous-secteurs.
- Faire refuser ou conclure « à approfondir » sur entrées invalides (effectif négatif) ou incomplètes (secteur absent).
- Harmoniser `a_confirmer_apres_cmp` entre `NOTES.md` et `arbre.yaml`.
- Ajouter un script `test` à la racine ou corriger la commande de la recette.
- Marquer `non vérifié` les champs de `preenregistrement.yaml` dont la source n'est pas publique et confirmée.

### Conclusion

**REFUSÉE** : le critère bloquant n° 2 échoue — 4 des 18 secteurs des annexes I et II de la directive 2022/2555 sont absents des choix de `q-secteur` et `NOTES.md` conserve l'assertion erronée 5/13 secteurs. Les autres critères bloquants de la recette n° 1 sont corrigés (cas-tests 27/27 verts et exécutés en CI, seuils PME 43 M€ conformes à la recommandation 2003/361/CE, 5/5 cas supplémentaires cohérents, bases juridiques et mentions conformes). Une nouvelle passe de correction suivie d'une recette n° 3 est nécessaire avant fusion.

## Recette n° 3

| Champ | Valeur |

| --- | --- |

| PR | #6 |

| Commit recetté | `540cb5b` (dernier commit de la PR au moment de la recette) |

| Date | 2026-12-04 |

| Environnement | `POSTE` (recette exécutée en local ; la session déclarait `CLOUD-WEB`) |

| Agent de recette | Session distincte du développement et des corrections (Copilot SDK) : oui |

| **Verdict** | `VALIDÉE AVEC RÉSERVES` |

### Commandes rejouées

```bash
git fetch origin && git checkout session/05-arbre-assujettissement && git pull   # 540cb5b, à jour
pnpm install --frozen-lockfile                                                  # lockfile à jour, OK
pnpm referentiel:valider                                                        # « Validation réussie : 11 fichier(s) valide(s). »
pnpm test                                                                       # script racine présent : vitest 7 tests, 7 passés (valider 6 + evaluator 1)
node outils/referentiel/bin/run-evaluator.js referentiels/assujettissement/2026-12/arbre.yaml referentiels/assujettissement/2026-12/cas-tests.yaml
# Résultat : 27 cas, 27 passés (100 %), exit 0
# 5 cas supplémentaires écrits par la recette (dont 2 limites) : 5/5 cohérents avec la directive
```

La CI est verte sur `540cb5b` (check-run « Valider les référentiels et tests » : SUCCESS, terminé 2026-12-04 06:50:33Z) et exécute l'évaluateur via `evaluator.test.ts` (27/27 cas) dans le workflow `Données — validation et tests`.

### Checklist commune

| Point | Résultat | Commentaire |

| --- | --- | --- |

| Dépendances fusionnées | ✅ | S-05 dépend de 01, fusionnée (#3). |

| Périmètre respecté | ✅ | Le diff ne touche que `referentiels/assujettissement/`, `outils/referentiel/`, `rapports/` et `package.json` (script `test` racine) ; ni `ROADMAP.md` ni le bloc d'état du `README.md`. |

| CI verte, tests rejoués | ✅ | CI SUCCESS sur `540cb5b` ; rejoués en local : validation 11 fichiers, vitest 7/7, évaluateur 27/27 (exit 0). |

| Aucun test désactivé | ✅ | `evaluator.test.ts` et `valider.test.ts` présents et exécutés ; aucun test supprimé ou ignoré. |

| Aucun secret | ✅ | Scan du diff (KEY/SECRET/TOKEN/PASSWORD/BEGIN PRIVATE) : aucune valeur réelle (seulement le mot « key » comme nom de variable dans l'évaluateur). |

| Aucune donnée réelle, aucun document de licence non confirmée | ✅ | Contenus fictifs/publics uniquement ; sources EUR-Lex citées. |

| Éléments « non vérifié » listés | ✅ | 6 champs `preenregistrement.yaml` marqués `non_verifie` ; points CMP listés dans `NOTES.md`. |

| Journal de `ROADMAP.md` sur `main` complet | ✅ | Passes 1 (dev), recette n° 1, correction n° 1, recette n° 2, correction n° 2 et mise à jour rapport consignées ; cette recette n° 3 y a été ouverte en début de passe. |

| Rapport de fin de session poussé et fidèle | ✅ | `rapports/05-arbre-assujettissement.md` présent, passes 1 à 3 intégrées. |

| Pas de promesse d'avis juridique ou de certification | ✅ | Voir checklist spécifique n° 6. |

| RLS sur toute nouvelle table (à partir de 11) | sans objet | Pas de table métier (session 05 = données). |

### Checklist spécifique

| # | Critère | Bloquant | Résultat | Preuve |

| --- | --- | --- | --- | --- |

| 1 | Validation et cas-tests verts en CI | oui | ✅ | `referentiel:valider` : 11 fichiers OK ; `pnpm test` racine fonctionne (7/7) ; `evaluator.test.ts` exécute les 27/27 cas en CI ; check-run SUCCESS sur `540cb5b`. Rejoué en local : 27/27, exit 0. |

| 2 | Les 18 secteurs des annexes I et II présents, vérifiés sur EUR-Lex | oui | ✅ | Directive 2022/2555 (EUR-Lex) : 11 secteurs annexe I (énergie, transport, banque, infrastructures de marché financier, santé, eau potable, eaux usées, infrastructure numérique, gestion des services TIC B2B, administration publique, espace) + 7 annexe II (services postaux, gestion des déchets, chimie, alimentation, fabrication, fournisseurs numériques, organismes de recherche). Les 45 choix de `q-secteur` couvrent bien ces 18 secteurs, dont les 4 ajoutés en correction n° 2 (espace, gestion des services TIC B2B, déchets, recherche). `NOTES.md` indique désormais 11/7 (corrigé). |

| 3 | Seuils PME vérifiés sur la recommandation 2003/361 | oui | ✅ | Recommandation 2003/361/CE (EUR-Lex, art. 2 de l'annexe) : < 250 personnes ET (CA ≤ 50 M€ OU bilan ≤ 43 M€). `arbre.yaml` : `q-total-bilan >= 43` / `< 43`, `q-chiffre-affaires >= 50` / `< 50`, `q-taille-salaries >= 250` ; seuils 50 salariés et 10 M€ couverts par les cas-tests et les cas limites. |

| 4 | 5 cas supplémentaires (dont 2 limites) passés à l'évaluateur | oui | ✅ | 5 cas écrits par la recette (limites : bilan exactement 43 M€ → EI ; exactement 250 salariés → EI ; plus exclusion micro 49 sal./9,9 M€ → non_concerne, filiale de groupe essentiel → EE, collectivité secteur important → EI) : 5/5 conformes à la directive. |

| 5 | Chaque règle a une base citée ; règles dépendantes de la CMP marquées | oui | ✅ | Les 14 règles ont `reference_article` ; 9 portent `a_confirmer_apres_cmp: true`, exactement les 9 listées dans `NOTES.md` (l'incohérence `r-groupe-important-seuil` de la recette n° 2 est corrigée). |

| 6 | Mentions « auto-évaluation, pas un avis juridique » ; aucun avis personnalisé | oui | ✅ | `mentions.yaml` : « Information fournie à titre informatif, pas un avis juridique », résultats au « probablement », renvoi vers un conseil juridique pour « à approfondir », référence à la loi du 6 janvier 1978. |

| 7 | Champs de pré-enregistrement sourcés ou marqués `non vérifié` | non | ✅ | 25 champs avec `source` ; statuts normalisés (`publique`, `semi-publique`, `semi-privée`, `restreinte`, `non_verifie`) ; 6 champs marqués `non_verifie`. Défaut de la recette n° 2 levé. |

### Essais négatifs

- `neg-1` (secteur non renseigné, 30 salariés) : conclut **non_concerne** au lieu de « à approfondir ».
- `neg-2` (effectif −5, secteur important, CA 100 M€) : conclut **EI** au lieu de refuser ou « à approfondir ».
- Aucun plantage silencieux (pas d'exception, exit propre), mais les conclusions sont incorrectes — défaut mineur persistant depuis la recette n° 2.

### Défauts

| # | Gravité | Description | Reproduction | Attendu | Obtenu |

| --- | --- | --- | --- | --- | --- |

| 1 | mineur | Essais négatifs : entrées incomplètes (secteur absent) ou contradictoires (effectif négatif) concluent `non_concerne` / `EI` au lieu de refuser ou conclure « à approfondir » | `cas-neg.yaml` (neg-1, neg-2) via `run-evaluator.js` | refus ou `a_approfondir` | `non_concerne` / `EI` |

| 2 | mineur | Règle `r-ei-prestataire-essentiel` inatteignable : l'évaluateur remplace toute clause `IN [...]` par `true` (`run-evaluator.js`), et la règle est placée après l'exclusion générale ; elle ne se déclenche jamais (les cas ct-023 à ct-025 passent par les règles sectorielles) | lecture de `run-evaluator.js` + ordre des règles dans `arbre.yaml` | règle fonctionnelle pour les prestataires essentiels | règle morte |

| 3 | mineur | Le corps de la PR #6 décrit encore l'état de la passe 1 (évaluateur « à corriger », 4/27) | `gh pr view 6` | corps à jour des passes 2 et 3 | corps obsolète |

### Réserves et suites proposées

- Faire refuser ou conclure « à approfondir » sur entrées incomplètes/contradicictoires (validation des entrées de l'évaluateur, ou règle « défaut = a_approfondir » pour clés manquantes).
- Corriger le traitement de l'opérateur `IN` dans l'évaluateur et repositionner `r-ei-prestataire-essentiel` avant l'exclusion générale, avec un cas-test dédié.
- Mettre à jour le corps de la PR #6 pour refléter l'état final.

### Conclusion

**VALIDÉE AVEC RÉSERVES** : tous les critères bloquants (n° 1 à 6) passent — cas-tests 27/27 verts et exécutés en CI sur `540cb5b`, 18 secteurs des annexes I/II conformes à EUR-Lex (11+7, `NOTES.md` corrigé), seuils PME conformes à la recommandation 2003/361/CE (bilan 43 M€), 5/5 cas supplémentaires cohérents, bases juridiques citées et marqueurs CMP cohérents, mentions conformes. Les défauts restants sont mineurs (essais négatifs, règle `IN` morte, corps de PR obsolète) et deviennent des suites proposées. La PR est fusionnable.
