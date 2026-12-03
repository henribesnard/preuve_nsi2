# Recette de la session 08 — Maquette cliquable

| Champ | Valeur |
| --- | --- |
| Session recettée | `sessions/08-maquette.md` |
| Environnement | `CLOUD` |
| Secrets | aucun |

Tu es l'agent de recette. Tu ne modifies pas la maquette. Rapport poussé dans `rapports/08-maquette.recette.md` (seul fichier que tu peux modifier), verdict en commentaire de la PR ; joindre les captures si possible, sinon les lister.

## Préparation

```bash
git fetch origin && git checkout <branche> && git pull
pnpm install --frozen-lockfile && pnpm maquette:donnees && pnpm maquette:captures && pnpm test
```

## Checklist spécifique

| # | Vérification | Bloquant |
| --- | --- | --- |
| 1 | Ouverture en `file://` sans erreur console (Playwright) | oui |
| 2 | Suivre le scénario de démonstration du README de bout en bout sans impasse | oui |
| 3 | Les données affichées viennent des YAML (modifier un titre d'objectif, régénérer : la maquette change) | oui |
| 4 | Mentions d'auto-évaluation présentes ; bandeau « données fictives » sur tous les écrans | oui |
| 5 | Aucune promesse de certification ou d'envoi automatique à l'ANSSI | oui |
| 6 | Captures en 1280 px et 768 px lisibles | non |

## Démarrage et fin de session

- **Démarrage** : `git checkout main && git pull origin main`, lire les passes précédentes de la session dans le « Journal des passes » de `ROADMAP.md`, puis y ajouter sur `main` ta ligne « Recette n° X », résultat « en cours » (`docs/PROCESSUS.md` §5). Ensuite `git fetch origin && git checkout <branche-de-la-PR> && git pull`.
- **Rapport** : écrire **`rapports/08-maquette.recette.md`** d'après `rapports/MODELE.md`, avec les tableaux de `templates/rapport-recette.md` (une nouvelle recette ajoute une section « Recette n° X »). **Pousser ce seul fichier** sur la branche de la PR, puis publier le verdict en commentaire de la PR (`docs/PROCESSUS.md` §4).
- **Validée** (`VALIDÉE` ou `VALIDÉE AVEC RÉSERVES`) : **fusionner la PR toi-même** (squash, CI verte, sans conflit ; `docs/PROCESSUS.md` §7), puis sur `main` : ligne de la session à `✅ Fusionnée`, ligne de journal complétée + ligne « Fusion », sessions débloquées, bloc d'état du `README.md`.
- **Refusée** : sur `main`, ligne de la session à `🔴 À corriger`, ligne de journal complétée avec les défauts bloquants en une phrase.
