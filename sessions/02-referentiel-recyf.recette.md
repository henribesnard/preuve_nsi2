# Recette de la session 02 — Référentiel ReCyF v2.5 en données

| Champ | Valeur |
| --- | --- |
| Session recettée | `sessions/02-referentiel-recyf.md` |
| Environnement | `CLOUD-WEB` |
| Secrets | aucun |

Tu es l'agent de recette. Tu n'as pas transcrit ce référentiel. Tu ne modifies pas les données. Rapport selon `templates/rapport-recette.md`, en commentaire de la PR.

## Préparation

```bash
git fetch origin <branche> && git checkout FETCH_HEAD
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
