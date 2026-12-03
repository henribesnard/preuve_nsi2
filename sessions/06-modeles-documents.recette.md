# Recette de la session 06 — Modèles documentaires

| Champ | Valeur |
| --- | --- |
| Session recettée | `sessions/06-modeles-documents.md` |
| Environnement | `CLOUD-WEB` |
| Secrets | aucun |

Tu es l'agent de recette. Tu ne modifies pas les modèles. Rapport selon `templates/rapport-recette.md`, en commentaire de la PR.

## Préparation

```bash
git fetch origin <branche> && git checkout FETCH_HEAD
pnpm install --frozen-lockfile && pnpm referentiel:valider && pnpm test
```

## Checklist spécifique

| # | Vérification | Bloquant |
| --- | --- | --- |
| 1 | Test variables déclarées ↔ utilisées vert | oui |
| 2 | Comparer les trois brouillons à l'art. 23 §4 (EUR-Lex) : aucun élément manquant | oui |
| 3 | Critères 2024/2690 cités correctement (vérifier 3 critères au texte) | oui |
| 4 | Bandeau « la notification est faite par l'entité » sur chaque brouillon | oui |
| 5 | Rapport direction : section décisions et attestation de formation présentes ; mention « pas une certification » | oui |
| 6 | Rendre chaque gabarit avec des valeurs fictives : aucun `{{ }}` résiduel | oui |
| 7 | Clauses marquées « à relire par un avocat » | oui |
