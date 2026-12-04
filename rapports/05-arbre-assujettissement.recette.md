# Rapport de recette — [S-05] Arbre d'assujettissement

| Champ | Valeur |
| --- | --- |
| Session | `sessions/05-arbre-assujettissement.recette.md` |
| Type | Recette n° 1 |
| Date | 2026-12-04 |
| Agent | Mistral Vibe (agent de recette, session distincte du développement Copilot SDK) |
| Environnement | `POSTE` (recette exécutée en local ; la session déclarait `CLOUD-WEB`) |
| Secrets utilisés | aucun |
| Branche | `session/05-arbre-assujettissement` |
| Commit de départ | `fa8ca9f` (main après `git pull`) |
| Dernier commit recetté | `901b020` |
| PR | #6 |

## État à la fin de la session

Recette n° 1 : **REFUSÉE** — plusieurs critères bloquants échouent (cas-tests non verts et non exécutés en CI, secteurs des annexes I/II non conformes, seuil de bilan PME erroné).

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
