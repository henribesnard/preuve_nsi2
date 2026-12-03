# Recette de la session 06 — Modèles documentaires

| Champ | Valeur |
| --- | --- |
| Session recettée | `sessions/06-modeles-documents.md` |
| Environnement | `CLOUD-WEB` |
| Secrets | aucun |

Tu es l'agent de recette. Tu ne modifies pas les modèles. Rapport poussé dans `rapports/06-modeles-documents.recette.md` (seul fichier que tu peux modifier), verdict en commentaire de la PR.

## Préparation

```bash
git fetch origin && git checkout <branche> && git pull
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

## Démarrage et fin de session

- **Démarrage** : `git checkout main && git pull origin main`, lire les passes précédentes de la session dans le « Journal des passes » de `ROADMAP.md`, puis y ajouter sur `main` ta ligne « Recette n° X », résultat « en cours » (`docs/PROCESSUS.md` §5). Ensuite `git fetch origin && git checkout <branche-de-la-PR> && git pull`.
- **Rapport** : écrire **`rapports/06-modeles-documents.recette.md`** d'après `rapports/MODELE.md`, avec les tableaux de `templates/rapport-recette.md` (une nouvelle recette ajoute une section « Recette n° X »). **Pousser ce seul fichier** sur la branche de la PR, puis publier le verdict en commentaire de la PR (`docs/PROCESSUS.md` §4).
- **Validée** (`VALIDÉE` ou `VALIDÉE AVEC RÉSERVES`) : **fusionner la PR toi-même** (squash, CI verte, sans conflit ; `docs/PROCESSUS.md` §7), puis sur `main` : ligne de la session à `✅ Fusionnée`, ligne de journal complétée + ligne « Fusion », sessions débloquées, bloc d'état du `README.md`.
- **Refusée** : sur `main`, ligne de la session à `🔴 À corriger`, ligne de journal complétée avec les défauts bloquants en une phrase.
