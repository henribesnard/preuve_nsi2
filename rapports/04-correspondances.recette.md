# Rapport de recette — [S-04] Correspondances entre référentiels

| Champ | Valeur |

| --- | --- |

| Session | `sessions/04-correspondances.md` (recette : `sessions/04-correspondances.recette.md`) |

| Type | Recette n° 1 |

| PR | #10 |

| Commit recetté | `0e6cc18` (tête de la PR au moment de la recette) |

| Date | 2026-12-04 |

| Environnement | `POSTE` (même environnement que la session recettée) |

| Agent de recette | Mistral Vibe / session distincte de celle du développement : oui |

| Secrets utilisés | aucun |

| Branche | `session/04-correspondances` |

| **Verdict** | `VALIDÉE AVEC RÉSERVES` |

## Commandes rejouées

```bash
git fetch origin && git checkout session/04-correspondances && git pull   # à jour, tête 0e6cc18
pnpm install --frozen-lockfile                                             # « Already up to date », aucune erreur
pnpm referentiel:valider                                                   # « Validation réussie : 20 fichier(s) valide(s) »
pnpm test                                                                  # 4 fichiers, 22 tests, 22 passed, 0 échec
pnpm referentiel:couverture                                                # taux recalculés, identiques à NOTES.md (voir ci-dessous)
gh api …/commits/0e6cc18…/check-runs                                       # CI « Valider les référentiels et tests » : success
```

## Checklist commune

| Point | Résultat | Commentaire |

| --- | --- | --- |

| Dépendances fusionnées | ✅ | 02 ✅ (#8) et 03 ✅ (#9) dans `ROADMAP.md` sur `main`. |

| Périmètre respecté | ✅ | `git diff main...HEAD` : 16 fichiers, tous dans le périmètre S-04 (outils/referentiel, referentiels/correspondances, fixtures, tests, rapport) ; ni `ROADMAP.md` ni le bloc d'état du `README.md` modifiés. |

| CI verte, tests rejoués | ✅ | Check run `success` sur `0e6cc18` (2026-12-04 17:37 UTC) ; 22/22 tests rejoués localement. |

| Aucun test désactivé | ✅ | Le diff n'ajoute que des tests (3 couverture + 1 détection dossier) ; aucun `skip`/`todo` ajouté. |

| Aucun secret | ✅ | Recherche manuelle `KEY|SECRET|TOKEN|PASSWORD|BEGIN PRIVATE` sur les fichiers de la PR : seul « Secrets utilisés | aucun » dans le rapport. |

| Aucune donnée réelle, aucun document de licence non confirmée | ✅ | Variante `recyf-2.5-test` marquée `statut: brouillon`, famille `recyf-test`, licence « Fictif », `source_url: https://exemple.invalid/…`. |

| Éléments « non vérifié » listés | ✅ | Section « Non vérifié / hypothèses » dans le corps de la PR (tables parcours/cyberdépart non produites, mapping thématique, licence H01). |

| Journal de `ROADMAP.md` complet ; PR ne modifie pas `ROADMAP.md` | ✅ | Passe 1 développement (terminée) et recette n° 1 (en cours) présentes sur `main` ; la PR ne touche pas `ROADMAP.md`. |

| Rapport de fin de session poussé et conforme | ✅ | `rapports/04-correspondances.md` présent dans la PR, conforme au modèle. |

| Pas de promesse d'avis juridique ou de certification | ✅ | Aucun texte de ce type dans les fichiers ajoutés. |

| RLS sur toute nouvelle table (à partir de 11) | sans objet | Session 04, aucune table métier applicative. |

## Checklist spécifique

| # | Critère (de `sessions/04-correspondances.recette.md`) | Bloquant | Résultat | Preuve (commande, sortie, capture) |

| --- | --- | --- | --- | --- |

| 1 | Validation verte, toutes références résolues | oui | ✅ | `pnpm referentiel:valider` → « Validation réussie : 20 fichier(s) valide(s) » ; le validateur résout chaque `source_mesure_id`/`cible_mesure_id` (`valider.ts:127-143`). |

| 2 | Recalculer le taux de couverture : identique à `NOTES.md` | oui | ✅ | `pnpm referentiel:couverture` → `recyf-2.5__recyf-2.5-test.yaml` : source 4/152 (2,6 %), cible 4/5 (80,0 %), cible sans correspondance `recyf-2.5-test:obj-02:m-06` ; exemple fictif 4/4 (100,0 %) / 4/5 (80,0 %), cible sans correspondance `fictif-1.1:obj-01:m-03`. Strictement identique au tableau de `NOTES.md`. |

| 3 | 15 liens tirés au hasard : type et justification plausibles | oui | ✅ | Le dépôt ne contient que **9 liens** au total (5 dans `recyf-2.5__recyf-2.5-test.yaml`, 4 dans l'exemple fictif) : tous ont été inspectés (moins de 15 existent). Pour chacun, le `type` et la `justification` sont plausibles au vu des résumés des deux côtés, ex. `recyf-2.5:obj-02:m-04` « Politique de sécurité » (2.B.1, « Définir et appliquer… ») → `inclut` vers m-04 « Rédiger la politique » et m-05 « Appliquer la politique » (scission 1→2 cohérente) ; `recyf-2.5:obj-01:m-01` + `m-02` → `inclus_dans` `recyf-2.5-test:obj-01:m-01` (fusion 2→1 cohérente avec le résumé « lister les activités et systèmes et consigner les exclusions »). |

| 4 | Variante de test couvre renommage, fusion, scission, ajout, suppression, et est marquée fictive | oui | ✅ | `referentiels/fixtures/recyf-2.5-test/referentiel.yaml` : `statut: brouillon`, `famille: recyf-test`, licence « Fictif — données de test uniquement ». Les 5 cas sont réalisés et couverts : renommage (`obj-01:m-03`→`m-02`, `equivalent`), fusion (`m-01`+`m-02`→`m-01`, `inclus_dans` ×2), scission (`obj-02:m-04`→`m-04`+`m-05`, `inclut` ×2), ajout (`obj-02:m-06` listée « cible sans correspondance » par le script), suppression (`recyf-2.5:obj-02:m-02` absente de la variante, listée « source sans correspondance »). |

| 5 | Les liens incertains sont listés pour H04 | non | ✅ | `NOTES.md`, section « Liens incertains à faire valider (H04) » : mapping thématique modules ANSSI ↔ objectifs ReCyF (marqué `non vérifié`) et divergences 12.6/14.5 de S-02. |

## Défauts

| # | Gravité (bloquant / mineur) | Description | Reproduction | Attendu | Obtenu |

| --- | --- | --- | --- | --- | --- |

| — | — | Aucun défaut constaté. | — | — | — |

## Réserves et suites proposées

- **Réserve (mineure, suite proposée)** : les livrables 1 et 2 de la session (`recyf-2.5__parcours-anssi-<AAAA-MM>.yaml`, `cyberdepart-<AAAA-MM>__recyf-2.5.yaml`) ne sont pas produits car le détail des 58 mesures du parcours ANSSI / 12 étapes Cyberdépart n'est pas en données (export authentifié jamais fourni depuis S-03, licence H01 non confirmée). C'est un prérequis manquant documenté, pas un défaut de la PR : rien n'a été inventé. Suite : fournir l'export authentifié + licence (H01), puis produire les deux tables dans une session dédiée.
- **Réserve (mineure, suite proposée)** : le critère « 15 liens tirés au hasard » ne peut porter que sur 9 liens, seuls liens existants dans le dépôt. Tous sont conformes.
- Suite proposée (hors périmètre) : faire valider par H04 le mapping thématique et les divergences 12.6/14.5 listés dans `NOTES.md`.

## Conclusion

**VALIDÉE AVEC RÉSERVES** : tous les critères bloquants de la checklist spécifique passent, la checklist commune est entièrement verte, la CI est verte sur le commit de tête `0e6cc18` et la PR est sans conflit. Les deux réserves sont des suites proposées documentées (prérequis manquant H01/export authentifié), pas des défauts bloquants. La PR #10 est fusionnable.
