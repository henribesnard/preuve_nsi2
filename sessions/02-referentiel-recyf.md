# Session 02 — Référentiel ReCyF v2.5 en données

| Champ | Valeur |
| --- | --- |
| Phase | 0 — Contenu préalable |
| Dépend de | 01 ; H01 (lettre ANSSI) pour le mode texte intégral seulement |
| Environnement | `CLOUD-WEB` |
| Secrets | aucun |
| Branche | `session/02-referentiel-recyf` |
| Recette | `sessions/02-referentiel-recyf.recette.md` |

## Objectif

Transcrire le ReCyF v2.5 (document de travail ANSSI du 17/03/2026) dans le format de la session 01 : 20 objectifs, leurs exigences et leurs moyens acceptables de conformité étiquetés EI ou EE.

## Entrées

- PDF officiel : `https://messervices.cyber.gouv.fr/documents-ressources/20260317_NIS_V2_ReCyF_v2.5.pdf` (à télécharger dans `sources/`, **jamais commité**).
- Étude : § « ReCyF v2.5 », § « Prérequis — Contenu à préparer ».
- `referentiels/README.md` et schémas (session 01).
- État du jalon H01 dans `ROADMAP.md`.

## Livrables

1. `referentiels/recyf/2.5/referentiel.yaml` : métadonnées, `source_url`, date, `statut: publie`.
   - Si H01 n'est **pas** `✅` : `mode_texte: resume`, `licence_verifiee: false`. Les intitulés et résumés sont **reformulés** (pas de copie de paragraphes), chaque élément porte sa `reference` (page, section).
   - Si H01 est `✅` avec autorisation écrite : `mode_texte: integral`, `texte_officiel` renseigné, licence citée.
2. `referentiels/recyf/2.5/objectifs.yaml` : les 20 objectifs (1-15 EI et EE, 16-20 EE seulement d'après l'étude, **à vérifier sur le PDF**) et toutes leurs mesures.
3. `referentiels/recyf/2.5/NOTES.md` : méthode de transcription, ambiguïtés rencontrées, écarts avec l'étude, éléments à faire valider par le consultant (H04).
4. Export tableur généré par `pnpm referentiel:exporter`, **non commité**, dont la commande est indiquée dans la PR pour la relecture H04.

## Hors périmètre

Correspondances (04). Parcours ANSSI (03). Toute autre version du ReCyF.

## Critères d'acceptation

- [ ] `pnpm referentiel:valider` passe.
- [ ] Exactement le nombre d'objectifs du PDF (20 attendus) ; nombre de mesures par objectif indiqué dans `NOTES.md` et égal au PDF.
- [ ] Chaque objectif et chaque mesure a une `reference` qui permet de retrouver le passage dans le PDF.
- [ ] Les étiquettes EI / EE correspondent au PDF (vérification par échantillon de 10 mesures listées dans la PR avec leur page).
- [ ] En mode `resume` : aucun passage de plus d'une phrase recopié du PDF.
- [ ] Le PDF n'est pas dans le dépôt.

## Points d'attention

- Si le PDF est inaccessible depuis l'environnement : **s'arrêter** et le signaler (nom de domaine bloqué). Ne jamais reconstituer le contenu de mémoire ou d'après des articles de presse.
- Le ReCyF n'est pas définitif : la structure doit permettre une version 2.6 ou définitive sans casser les identifiants.

## Démarrage et fin de session

- **Démarrage** : sur le poste ou le VPS, `git checkout main && git pull origin main`, puis `git checkout -b session/02-referentiel-recyf` (en cloud, vérifier que `main` est à jour avec `git fetch origin main`). Voir `docs/ENVIRONNEMENTS.md` (`POSTE`).
- **Fin** : écrire le rapport **`rapports/02-referentiel-recyf.md`** d'après `rapports/MODELE.md` et le pousser sur la branche de la session, même si la session est bloquée ou inachevée (`docs/PROCESSUS.md` §3). Une session de correction ajoute une section « Correction n° X » à ce même fichier.
