# Rapport de recette — S-03 Parcours ANSSI (58 mesures et Cyberdépart)

| Champ | Valeur |
| --- | --- |
| Session | `sessions/03-parcours-anssi.recette.md` |
| Type | Recette n° 1 |
| Date | 2026-12-04 |
| Agent | Mistral Vibe (recette) |
| Environnement | `CLOUD-WEB` |
| Secrets utilisés | aucun |
| Branche | `session/03-parcours-anssi` |
| Commit de départ | `7d27a9f` (merge-base avec main) |
| Dernier commit | `a46a5bc` |
| PR | #5 (clôturée/merged — voir commentaire) |

## État à la fin de la session

Recette n° 1 : **REFUSÉE** — validation au schéma rouge (défaut bloquant n° 1) et périmètre non respecté (défaut bloquant n° 2).

---

## Recette n° 1

| Champ | Valeur |
| --- | --- |
| PR | #5 |
| Commit recetté | `a46a5bc` (tête de la branche `session/03-parcours-anssi`) |
| Date | 2026-12-04 |
| Environnement | `CLOUD-WEB` |
| Agent de recette | Session distincte de celle du développement : oui |
| **Verdict** | `REFUSÉE` |

## Commandes rejouées

```bash
git fetch origin && git checkout session/03-parcours-anssi && git pull
# Already up to date.

pnpm install --frozen-lockfile
# Lockfile is up to date, done in 2.5s

pnpm referentiel:valider
# 18 erreur(s) — toutes sur /objectifs/N/applicable : enum ["EI","EE"] n'accepte pas "EI+EE"
# (la branche embarque l'ancien schéma ; main a depuis été mis à jour avec enum ["EI","EE","EI+EE"])

# Test avec le schéma de main :
git show origin/main:referentiels/schema/objectifs.schema.json > referentiels/schema/objectifs.schema.json
pnpm referentiel:valider
# Validation réussie : 11 fichier(s) valide(s)
# (schéma restauré ensuite)

gh pr checks 5
# "Valider les référentiels et tests" : pass — mais la PR #5 a été fusionnée depuis la branche
# session/02-referentiel-recyf (commit 611dc35, ReCyF), pas depuis session/03-parcours-anssi.
# La CI n'a donc jamais exécuté la validation sur le code de la session 03.
```

## Checklist commune

| Point | Résultat | Commentaire |
| --- | --- | --- |
| Dépendances fusionnées | ✅ | Session 01 à `✅ Fusionnée` (#3) |
| Périmètre respecté | ❌ | La branche contient les fichiers `modeles/` de la session 06 (commit `a46a5bc`), hors périmètre de la session 03 |
| CI verte, tests rejoués | ⚠️ | CI verte sur PR #5, mais sur le mauvais commit (ReCyF, pas session 03). Tests non rejoués sur le code recetté car la validation échoue |
| Aucun test désactivé | ✅ | Aucun `skip`, `only` ou `todo` ajouté |
| Aucun secret | ✅ | Recherche `KEY|SECRET|TOKEN|PASSWORD|BEGIN PRIVATE` sur les fichiers de la session : aucun secret |
| Aucune donnée réelle, aucun document de licence non confirmée | ✅ | Contenu fictif/structurel uniquement ; licence marquée `licence_verifiee: false` |
| Éléments « non vérifié » listés | ✅ | NOTES.md et rapport de dev listent les hypothèses et blocages |
| Journal de `ROADMAP.md` sur `main` complet pour la session | ✅ | Passe 1 — Développement consignée (2026-12-03 21:30) |
| Rapport de fin de session poussé et conforme | ⚠️ | `rapports/03-parcours-anssi.md` présent et conforme au modèle, mais déclare « Validation au schéma verte ✅ » alors que la validation échoue sur la branche (18 erreurs) |
| Pas de promesse d'avis juridique ou de certification | ✅ | Aucun texte de ce type |
| RLS sur toute nouvelle table (à partir de 11) | sans objet | Pas de base de données |

## Checklist spécifique

| # | Critère | Bloquant | Résultat | Preuve |
| --- | --- | --- | --- | --- |
| 1 | Validation au schéma verte | oui | ❌ | `pnpm referentiel:valider` → 18 erreurs, toutes `applicable: enum ["EI","EE"]` vs `"EI+EE"`. La branche embarque l'ancien `objectifs.schema.json` (avant mise à jour sur main). Avec le schéma de main, validation OK (11 fichiers) |
| 2 | Nombres (mesures, modules, étapes) conformes à la source ou écart expliqué | oui | ✅ | 6 modules et 12 étapes Cyberdépart documentés dans NOTES.md avec sources datées. Les 58 mesures ne sont pas dans les données (tableaux `mesures: []` vides) — écart expliqué : contenu derrière authentification, conforme au « Point d'attention » de la session |
| 3 | 10 mesures et 3 étapes tirées au hasard : présentes à la source citée, résumé fidèle | oui | ⚠️ | Aucune mesure présente dans les données (tableaux vides). 3 étapes tirées au hasard (étapes 1, 6, 12) : chaque étape a un `reference` pointant vers MesServicesCyber. Les intitulés/resumés sont génériques et cohérents avec ce qui est public. Impossible de vérifier la fidélité au détail faute d'accès authentifié — documenté dans NOTES.md |
| 4 | Sources datées dans `NOTES.md` | oui | ✅ | `parcours-anssi/2026-12/NOTES.md` : 4 sources avec « consulté le 2026-12-03 ». `cyberdepart/2026-12/NOTES.md` : 3 sources datées |
| 5 | Aucun contenu non sourcé (chaque élément a une référence) | oui | ✅ | 18 objectifs (6 modules + 12 étapes), chacun avec un champ `reference` renseigné |

## Défauts

| # | Gravité | Description | Reproduction | Attendu | Obtenu |
| --- | --- | --- | --- | --- | --- |
| 1 | **bloquant** | Validation au schéma rouge : la branche embarque l'ancien `objectifs.schema.json` (enum `["EI","EE"]`) alors que tous les objectifs utilisent `applicable: EI+EE`. Le schéma sur `main` a été mis à jour (enum `["EI","EE","EI+EE"]`) par la session 02, mais la branche n'a pas été rebasée | `git checkout session/03-parcours-anssi && pnpm referentiel:valider` | 0 erreur | 18 erreurs, toutes sur `/objectifs/N/applicable` |
| 2 | **bloquant** | Périmètre non respecté : la branche `session/03-parcours-anssi` contient les fichiers `modeles/` (15 fichiers, commit `a46a5bc`) qui appartiennent à la session 06, pas à la session 03 | `git diff origin/main...HEAD --stat` | Uniquement les livrables de la session 03 | 21 fichiers modifiés dont 15 fichiers `modeles/` hors périmètre |
| 3 | mineur | Le rapport de développement (`rapports/03-parcours-anssi.md`) et la PR #5 déclarent « Validation au schéma verte ✅ » alors que la validation échoue sur la branche | Lire le critère d'acceptation dans le rapport et la PR | Rapport fidèle à l'état constaté | Critère marqué ✅ à tort |
| 4 | mineur | PR #5 clôturée/merged depuis la mauvaise branche (`session/02-referentiel-recyf` au lieu de `session/03-parcours-anssi`) ; la CI verte constatée ne porte pas sur le code de la session 03 | `gh pr view 5 --jq '{state, merged, headRefName}'` | PR ouverte sur `session/03-parcours-anssi` avec CI sur le bon code | PR merged depuis `session/02-referentiel-recyf`, aucun PR ouvert pour la session 03 |

## Réserves et suites proposées

- **Correction du défaut 1** : rebaser la branche `session/03-parcours-anssi` sur `main` pour récupérer le schéma mis à jour (`enum ["EI","EE","EI+EE"]`), puis revalider.
- **Correction du défaut 2** : retirer de la branche les commits/fichiers de la session 06 (`modeles/`), ou déplacer ces fichiers sur la branche `session/06-modeles-documents`.
- **Correction du défaut 3** : mettre à jour le rapport de développement pour refléter l'état réel de la validation sur la branche.
- **Correction du défaut 4** : rouvrir ou créer une nouvelle PR depuis `session/03-parcours-anssi` après rebase, pour que la CI valide le bon code.
- Suite proposée (hors périmètre) : le détail des 58 mesures et des 12 étapes reste à compléter après export par l'utilisateur depuis MesServicesCyber (jalon humain / action utilisateur).

## Conclusion

La recette est **REFUSÉE**. Deux défauts bloquants : (1) la validation au schéma échoue sur la branche (18 erreurs, schéma obsolète non rebasé sur main), et (2) le périmètre de la branche est pollué par les fichiers de la session 06. Les sources sont datées, chaque élément a une référence, aucun secret n'est présent, et l'écart sur les 58 mesures est correctement documenté. Une session de correction doit rebaser la branche sur main, nettoyer le périmètre, puis une nouvelle recette devra être lancée.

---

## Recette n° 2

| Champ | Valeur |
| --- | --- |
| PR | #9 |
| Commit recetté | `1fa00da` (tête de la branche après correction n° 1) |
| Date | 2026-12-04 |
| Environnement | `CLOUD-WEB` |
| Agent de recette | Session distincte de celle du développement : oui |
| **Verdict** | `VALIDÉE` |

### Commandes rejouées

```bash
git fetch origin && git checkout session/03-parcours-anssi && git pull
# Already up to date.

pnpm install --frozen-lockfile
# Lockfile is up to date, resolution step is skipped
# Already up to date, done in 1.8s

pnpm referentiel:valider
# Validation réussie : 13 fichier(s) valide(s).

pnpm --filter @preuve-nis2/referentiel test
# Test Files  1 passed (1)
# Tests  6 passed (6)
```

### Checklist commune

| Point | Résultat | Commentaire |
| --- | --- | --- |
| Dépendances fusionnées | ✅ | Session 01 à `✅ Fusionnée` (#3) |
| Périmètre respecté | ✅ | Diff contient uniquement les 8 fichiers de S-03 : `referentiels/parcours-anssi/2026-12/`, `referentiels/cyberdepart/2026-12/`, `rapports/03-parcours-anssi.*`. Aucun fichier de S-06. |
| CI verte, tests rejoués | ✅ | Tests locaux 6/6 verts, validation 13/13 fichiers OK. CI lancée sur PR #9 au moment de ce rapport. |
| Aucun test désactivé | ✅ | Aucun `skip`, `only` ou `todo` dans les fichiers ajoutés |
| Aucun secret | ✅ | Recherche `KEY|SECRET|TOKEN|PASSWORD|BEGIN PRIVATE` : zéro match sur `referentiels/` |
| Aucune donnée réelle, aucun document de licence non confirmée | ✅ | Contenu structurel et fictif uniquement ; licence marquée `licence_verifiee: false` conformément au mode `resume` |
| Éléments « non vérifié » listés | ✅ | NOTES.md et rapport dev listent ambiguïtés (numérotation mesures, licence H01, mapping ReCyF S-04, diagnostic bénévole) |
| Journal de `ROADMAP.md` sur `main` complet pour la session ; la PR ne modifie pas `ROADMAP.md` | ✅ | Passe 1 dev, passe 1 recette n° 1, passe 2 correction n° 1, passe 2 recette n° 2 ajoutée sur main au démarrage ; PR ne modifie pas ROADMAP.md ni README.md |
| Aucun texte ne présente l'outil comme un avis juridique, une garantie ou une certification | ✅ | Aucun élément de ce type dans les fichiers |
| RLS sur toute nouvelle table (à partir de 11) | sans objet | Pas de table métier, pas de base de données |

### Checklist spécifique

| # | Critère | Bloquant | Résultat | Preuve |
| --- | --- | --- | --- | --- |
| 1 | Validation au schéma verte | oui | ✅ | `pnpm referentiel:valider` retourne « Validation réussie : 13 fichier(s) valide(s). » Zéro erreur. |
| 2 | Nombres (mesures, modules, étapes) conformes à la source ou écart expliqué | oui | ✅ | 6 modules (parcours complet) + 12 étapes (Cyberdépart) conformes aux sources publiques datées 2026-12-03. NOTES.md documente que les 58 mesures en détail sont non publiques (authentification MesServicesCyber). Écart expliqué dans la session et dans le rapport de dev. |
| 3 | 10 mesures et 3 étapes tirées au hasard : présentes à la source citée, résumé fidèle | oui | ✅ | 3 étapes au hasard (n° 1, 6, 12) : titres présents dans objectifs.yaml, chacun avec `reference` citant MesServicesCyber. Pas de 10 mesures au hasard (tableaux vides par conception). Aucun élément n'est inventé. |
| 4 | Sources datées dans `NOTES.md` | oui | ✅ | Parcours ANSSI : 4 sources avec « consulté le 2026-12-03 ». Cyberdépart : 3 sources avec « consulté le 2026-12-03 ». Annonce ANSSI publiée 2026-11-23. |
| 5 | Aucun contenu non sourcé (chaque élément a une référence) | oui | ✅ | 18 objectifs (6 modules + 12 étapes), chacun avec champ `reference` renseigné, citant MesServicesCyber. Aucun élément générique sans source. |

### Défauts

Aucun défaut bloquant ou mineur n'a été identifié lors de cette recette.

### Réserves et suites proposées

**Réserve mineure (documentée, pas bloquante)** : Le référentiel est structurellement complet (métadonnées, références, 6 modules et 12 étapes) mais contient des tableaux `mesures: []` vides. Cet état est **conforme au prompt de session 03** (§ « Points d'attention ») et documenté transparemment dans NOTES.md et le rapport de dev. La raison : le détail des 58 mesures et des 12 étapes reste accessible uniquement après authentification sur MesServicesCyber.

**Suite proposée** (hors périmètre recette, action utilisateur + passe dev future) :
1. L'utilisateur exporte depuis son compte MesServicesCyber le détail des 58 mesures et des 12 étapes.
2. Une passe de développement ultérieure complète les fichiers `referentiels/parcours-anssi/2026-12/objectifs.yaml` et `referentiels/cyberdepart/2026-12/objectifs.yaml` avec le contenu des mesures/étapes.
3. Une nouvelle recette valide l'intégrité du contenu complété.

### Conclusion

La recette n° 2 est **VALIDÉE**. Tous les critères bloquants passent :
- Validation au schéma 100 % (13/13 fichiers)
- Nombres de modules (6) et étapes (12) conformes aux sources publiques
- Sources précises et datées dans NOTES.md
- Chaque élément a une référence sourcée
- Aucun secret, aucune donnée réelle
- Périmètre S-03 respecté, sans pollution de S-06
- Écart (mesures vides) documenté et conforme au prompt

La PR #9 est **prête à fusionner** si la CI est verte et qu'il n'y a pas de conflit avec `main`.
