# Recette de la session 02 — Référentiel ReCyF v2.5 en données

| Champ | Valeur |
| --- | --- |
| Session recettée | `sessions/02-referentiel-recyf.md` |
| Environnement | `CLOUD-WEB` |
| Secrets | aucun |

Tu es l'agent de recette. Tu n'as pas transcrit ce référentiel. Tu ne modifies pas les données. Rapport poussé dans `rapports/02-referentiel-recyf.recette.md` (seul fichier que tu peux modifier), verdict en commentaire de la PR.

## Préparation

```bash
git fetch origin && git checkout <branche> && git pull
pnpm install --frozen-lockfile && pnpm referentiel:valider
mkdir -p sources && curl -fsSL -o sources/recyf-2.5.pdf "https://messervices.cyber.gouv.fr/documents-ressources/20260317_NIS_V2_ReCyF_v2.5.pdf"
```

Si le PDF est inaccessible, le verdict est `REFUSÉE` faute de pouvoir vérifier (ne pas recetter sur la seule foi des données).

## Checklist spécifique

| # | Vérification | Bloquant |
| --- | --- | --- |
| 1 | Validation au schéma verte | oui |
| 2 | Nombre d'objectifs identique au PDF ; applicabilité EI/EE des objectifs identique au PDF | oui |
| 3 | Tirer **15 mesures au hasard** (pas celles de la PR) : référence exacte, étiquette exacte, résumé fidèle | oui |
| 4 | Pour 3 objectifs entiers : aucune mesure manquante ni en trop | oui |
| 5 | Mode texte cohérent avec l'état de H01 ; en mode `resume`, aucune copie de passage long (comparer 10 résumés au PDF) | oui |
| 6 | Le PDF et tout fichier dans `sources/` sont absents du commit | oui |
| 7 | `NOTES.md` liste les ambiguïtés et les points à valider par le consultant | non |

## Essais négatifs

- Rechercher dans les résumés des phrases identiques au PDF (extraction texte du PDF puis recherche de chaînes de plus de 15 mots).

## Démarrage et fin de session

- **Démarrage** : `git checkout main && git pull origin main`, lire les passes précédentes de la session dans le « Journal des passes » de `ROADMAP.md`, puis y ajouter sur `main` ta ligne « Recette n° X », résultat « en cours » (`docs/PROCESSUS.md` §5). Ensuite `git fetch origin && git checkout <branche-de-la-PR> && git pull`.
- **Rapport** : écrire **`rapports/02-referentiel-recyf.recette.md`** d'après `rapports/MODELE.md`, avec les tableaux de `templates/rapport-recette.md` (une nouvelle recette ajoute une section « Recette n° X »). **Pousser ce seul fichier** sur la branche de la PR, puis publier le verdict en commentaire de la PR (`docs/PROCESSUS.md` §4).
- **Validée** (`VALIDÉE` ou `VALIDÉE AVEC RÉSERVES`) : **fusionner la PR toi-même** (squash, CI verte, sans conflit ; `docs/PROCESSUS.md` §7), puis sur `main` : ligne de la session à `✅ Fusionnée`, ligne de journal complétée + ligne « Fusion », sessions débloquées, bloc d'état du `README.md`.
- **Refusée** : sur `main`, ligne de la session à `🔴 À corriger`, ligne de journal complétée avec les défauts bloquants en une phrase.
