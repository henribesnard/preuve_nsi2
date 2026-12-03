# Recette de la session 15 — Plan de mesures ReCyF

| Champ | Valeur |
| --- | --- |
| Session recettée | `sessions/15-plan-mesures.md` |
| Environnement | `CLOUD` (Docker requis) |
| Secrets | aucun |

Tu es l'agent de recette. Tu ne modifies pas le code. Rapport poussé dans `rapports/15-plan-mesures.recette.md` (seul fichier que tu peux modifier), verdict en commentaire de la PR.

## Préparation

```bash
git fetch origin && git checkout <branche> && git pull
cp .env.example .env && pnpm install --frozen-lockfile && pnpm infra:up && pnpm db:migrate && pnpm db:seed && pnpm dev:utilisateurs && pnpm test && pnpm test:e2e
```

## Checklist spécifique

| # | Vérification | Bloquant |
| --- | --- | --- |
| 1 | Nombre de mesures d'un plan EI et d'un plan EE = comptage direct dans les YAML | oui |
| 2 | Justification obligatoire pour `non_applicable` (essai par l'API brute) | oui |
| 3 | Avancement : recalcul à la main sur un objectif | oui |
| 4 | Historique et journal d'audit alimentés à chaque modification | oui |
| 5 | Refus de plan sans assujettissement ; plan volontaire marqué | oui |
| 6 | Isolation entre clients d'un même MSSP | oui |

## Démarrage et fin de session

- **Démarrage** : `git fetch origin && git checkout <branche-de-la-PR> && git pull` (poste, VPS ou cloud).
- **Fin** : écrire le rapport **`rapports/15-plan-mesures.recette.md`** d'après `rapports/MODELE.md`, avec les tableaux de `templates/rapport-recette.md` (une nouvelle recette ajoute une section « Recette n° X »). **Pousser ce seul fichier** sur la branche de la PR, puis publier le verdict en commentaire de la PR (`docs/PROCESSUS.md` §4).
