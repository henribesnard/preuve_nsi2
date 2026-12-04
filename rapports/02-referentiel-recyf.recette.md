# Rapport de recette — [S-02] Référentiel ReCyF v2.5 en données

| Champ | Valeur |
| --- | --- |
| PR | #8 |
| Commit recetté | `6485be1` (tête de la PR au moment de la recette ; les données ReCyF `611dc35` sont déjà sur `main` via #5) |
| Date | 2026-12-04 |
| Environnement | `CLOUD-WEB` (poste partagé) |
| Agent de recette | Mistral Vibe — session distincte de celle du développement (Copilot SDK) : oui |
| **Verdict** | `VALIDÉE AVEC RÉSERVES` |

## Commandes rejouées

```bash
git fetch origin && git checkout copilot/session-02-recyf-data && git pull   # tête = 6485be1
pnpm install --frozen-lockfile                                               # OK, « Already up to date »
pnpm referentiel:valider                                                     # « Validation réussie : 9 fichier(s) valide(s). »
pnpm --filter @preuve-nis2/referentiel test                                  # 6 tests, 0 échec
pnpm referentiel:exporter                                                    # CSV + XLSX écrits dans exports/ (ignoré par Git)
curl -fsSL -o sources/recyf-2.5.pdf "https://messervices.cyber.gouv.fr/documents-ressources/20260317_NIS_V2_ReCyF_v2.5.pdf"
# → PDF 1.7, 965 769 octets, 47 pages ; pdftotext -enc UTF-8 pour l'extraction
```

CI GitHub sur `6485be1` : check « Valider les référentiels et tests » = `success`.

## Checklist commune

| Point | Résultat | Commentaire |
| --- | --- | --- |
| Dépendances fusionnées | ✅ | Session 01 fusionnée (#3) ; H01 non levé → mode `resume` attendu, et c'est bien le mode retenu. |
| Périmètre respecté | ✅ | La PR #8 n'ajoute que `rapports/02-referentiel-recyf.md` ; ni `ROADMAP.md` ni le bloc d'état du `README.md` ne sont modifiés par la PR. |
| CI verte, tests rejoués | ✅ | Check GitHub `success` sur `6485be1` ; 6 tests rejoués localement, 0 échec. |
| Aucun test désactivé | ✅ | Les 6 tests et les fixtures (étiquette invalide, texte_officiel en mode résumé, etc.) sont intacts. |
| Aucun secret | ✅ | Recherche `KEY|SECRET|TOKEN|PASSWORD|BEGIN PRIVATE` : aucune valeur, seulement des mentions documentaires. |
| Aucune donnée réelle, aucun document de licence non confirmée | ✅ | Données ReCyF = document public ANSSI ; `licence_verifiee: false`, mode `resume`. |
| Éléments « non vérifié » listés | ✅ | PR et rapport listent H01, H04, les divergences 12.6 / 14.5. |
| Journal de `ROADMAP.md` complet pour la session | ✅ | Section S-02 présente sur `main` (passe 1 développement) ; cette recette y ajoute « Recette n° 1 ». |
| Rapport de fin de session poussé et conforme | ✅ | `rapports/02-referentiel-recyf.md` dans la PR, conforme au modèle, fidèle (écarts PR #5 consignés). |
| Pas de promesse d'avis juridique ou de certification | ✅ | Aucun texte de ce type dans les livrables. |
| RLS sur toute nouvelle table (à partir de 11) | sans objet | Pas de code applicatif dans cette session. |

## Checklist spécifique

| # | Critère | Bloquant | Résultat | Preuve |
| --- | --- | --- | --- | --- |
| 1 | Validation au schéma verte | oui | ✅ | `pnpm referentiel:valider` → 9 fichiers valides. |
| 2 | Nombre d'objectifs et applicabilité EI/EE identiques au PDF | oui | ✅ | 20 objectifs dans le YAML ; PDF : objectifs 1-15 « applicables aux entités importantes et essentielles », 16-20 « essentielles seules ». YAML : `applicable` EI+EE pour 1-15, EE pour 16-20. |
| 3 | 15 mesures au hasard : référence, étiquette, résumé fidèle | oui | ✅ | Échantillon ci-dessous ; les 152 codes et les 152 étiquettes ont en outre été comparés globalement au PDF (0 code manquant, 0 en trop, 0 étiquette discordante avec le libellé du code). |
| 4 | 3 objectifs entiers sans mesure manquante ni en trop | oui | ✅ | Vérifié pour **les 20 objectifs** : extraction des codes par section du PDF (pages 7-38) comparée aux codes du YAML — aucune différence. |
| 5 | Mode texte cohérent avec H01 ; aucune copie de passage long en mode `resume` | oui | ✅ | H01 = `⬜ À faire` → `mode_texte: resume`, `licence_verifiee: false`, aucun champ `texte_officiel` (0 occurrence, contrôle aussi couvert par le test « texte_officiel présent en mode résumé »). 15 résumés comparés au PDF : reformulations fidèles. |
| 6 | PDF et `sources/` absents du commit | oui | ✅ | `git ls-files sources/ exports/` = vide ; `sources/` et `exports/` dans `.gitignore` ; `611dc35` et `6485be1` ne contiennent aucun fichier de `sources/`. |
| 7 | `NOTES.md` liste ambiguïtés et points à valider (H04) | non | ✅ | Divergences 12.6 / 14.5, options générales de conformité non modélisées, état de H01, méthode et totaux par objectif. |

### Échantillon des 15 mesures tirées au hasard (référence, étiquette, fidélité du résumé)

| Référence | Étiquette | Résumé jugé fidèle au PDF |
| --- | --- | --- |
| `1.2-EI/EE, p.7` | EI+EE | ✅ justification des systèmes exclus |
| `5.B.2-EI/EE, p.13` | EI+EE | ✅ maintien à jour des bases/signatures des outils de protection |
| `7.B.1-EI/EE, p.17` | EI+EE | ✅ documentation des communications nécessaires entre SI et tiers |
| `7.B.2-EE, p.17` | EE | ✅ flux entre sous-systèmes (EE seulement dans le PDF) |
| `7.B.4-EI/EE, p.17` | EI+EE | ✅ filtrage par pare-feu dédiés avec les SI tiers |
| `10.A.2-EI/EE, p.20` | EI+EE | ✅ compte individuel réservé à son utilisateur/processus (mapping vérifié en lecture brute : paragraphe 2 du groupe 10.A.1-6) |
| `13.6-EE, p.26` | EE | ✅ PCA/PRA cohérents avec les scénarios de crise cyber |
| `14.1-EI/EE, p.27` | EI+EE | ✅ procédure de mode crise |
| `17.4-EE, p.32` | EE | ✅ rapport d'audit : conformité, niveau, faiblesses, recommandations |
| `19.2-EE, p.35` | EE | ✅ ressources d'administration gérées par l'entité ou son mandataire |
| `19.3-EE, p.35` | EE | ✅ matériels d'administration à usage exclusif |
| `19.4-EE, p.35` | EE | ✅ poste physique dédié à l'administration |
| `19.7-EE, p.35` | EE | ✅ liaisons physiques / interfaces réservées |
| `19.9-EE, p.36` | EE | ✅ mesures de réduction du risque si liaison dédiée impossible |
| `19.12-EE, p.36` | EE | ✅ chiffrement/authentification des communications d'administration, sinon mesures compensatoires |

Toutes les références de mesures (code + page) ont été vérifiées : les 152 pages déclarées correspondent aux pages où figurent les codes dans le PDF (`PAGE_CHECK_BAD=[]`).

## Essais négatifs

- Extraction du texte du PDF (`pdftotext -enc UTF-8`, 47 pages) puis recherche, dans chaque `titre`, `intitule` et `resume` du YAML, de **fenêtres de 16 mots consécutifs** identiques au PDF : **0 occurrence** (`COPY_16WORD_HITS=[]`). Aucune copie de passage long en mode `resume`.
- Codes en double dans le YAML : aucun (`DUP_IDS=[]`, `DUP_REFS=[]`).

## Défauts

| # | Gravité | Description | Reproduction | Attendu | Obtenu |
| --- | --- | --- | --- | --- | --- |
| — | — | Aucun défaut bloquant. | | | |

## Réserves et suites proposées

| # | Réserve | Suite proposée |
| --- | --- | --- |
| 1 | `12.6-EI/EE` : le code porte EI/EE mais le tableau attendu de la p.25 indique Non/Oui (EE seule) ; étiquette enregistrée = EE. `14.5-EE` : code EE mais tableau p.27 Oui/Oui ; étiquette enregistrée = EI+EE. Le PDF se contredit lui-même sur ces deux mesures. | Faire confirmer par le consultant (H04), comme déjà listé dans `NOTES.md` et la PR. |
| 2 | Anomalie de suivi : les données ReCyF (`611dc35`) ont été fusionnées via la PR #5 intitulée S-03. | Examiner par l'utilisateur ; consigné dans le rapport de développement et le journal. |
| 3 | H01 non levé : licence non vérifiée, mode `resume` obligatoire. | Lever H01 avant toute évolution vers le mode `integral`. |

## Conclusion

Tous les critères bloquants passent : la transcription des 20 objectifs et 152 mesures est complète, exacte en références/étiquettes/pages, fidèle en résumés, sans copie du PDF, et le PDF reste hors du dépôt. **Verdict VALIDÉE AVEC RÉSERVES** — la PR est fusionnable ; les réserves sont des suites H01/H04 déjà tracées.
