# Recette de la session 24 — Connecteur Entra ID

| Champ | Valeur |
| --- | --- |
| Session recettée | `sessions/24-connecteur-entra.md` |
| Environnement | `CLOUD-ENTRA` |
| Secrets | `ENTRA_TEST_TENANT_ID`, `ENTRA_TEST_CLIENT_ID`, `ENTRA_TEST_CLIENT_SECRET` |

Tu es l'agent de recette. Tu ne modifies pas le code. Rapport poussé dans `rapports/24-connecteur-entra.recette.md` (seul fichier que tu peux modifier), verdict en commentaire de la PR. Sans les trois secrets, le verdict est `REFUSÉE` faute de pouvoir recetter (ne pas valider sur les seules réponses simulées).

## Préparation

Partir d'un clone propre de la branche de la PR, dans l'environnement indiqué ci-dessus :

```bash
git fetch origin && git checkout <branche> && git pull
cp .env.example .env    # valeurs factices de dev ; secrets éventuels fournis par l'environnement
pnpm install --frozen-lockfile && pnpm infra:up && pnpm db:migrate && pnpm db:seed && pnpm dev:utilisateurs
pnpm lint && pnpm typecheck && pnpm test && pnpm test:e2e
```

Puis rejouer les commandes de la section « Comment vérifier » de la PR.

## Checklist spécifique

| # | Vérification | Bloquant |
| --- | --- | --- |
| 1 | Tests unitaires et d'intégration verts contre le tenant de test | oui |
| 2 | Comparer le taux MFA produit avec celui affiché dans le centre d'administration Entra (ou via Graph directement) | oui |
| 3 | Liste des comptes à privilèges identique à Graph | oui |
| 4 | Permissions demandées = liste documentée, toutes en lecture | oui |
| 5 | Rechercher le secret client dans logs, base et preuves : absent | oui |
| 6 | Aucune donnée d'annuaire au-delà de la minimisation documentée | oui |
| 7 | Révoquer temporairement le consentement (ou simuler 401/403) : échec propre et journalisé | non |

## Démarrage et fin de session

- **Démarrage** : `git checkout main && git pull origin main`, lire les passes précédentes de la session dans le « Journal des passes » de `ROADMAP.md`, puis y ajouter sur `main` ta ligne « Recette n° X », résultat « en cours » (`docs/PROCESSUS.md` §5). Ensuite `git fetch origin && git checkout <branche-de-la-PR> && git pull`.
- **Rapport** : écrire **`rapports/24-connecteur-entra.recette.md`** d'après `rapports/MODELE.md`, avec les tableaux de `templates/rapport-recette.md` (une nouvelle recette ajoute une section « Recette n° X »). **Pousser ce seul fichier** sur la branche de la PR, puis publier le verdict en commentaire de la PR (`docs/PROCESSUS.md` §4).
- **Validée** (`VALIDÉE` ou `VALIDÉE AVEC RÉSERVES`) : **fusionner la PR toi-même** (squash, CI verte, sans conflit ; `docs/PROCESSUS.md` §7), puis sur `main` : ligne de la session à `✅ Fusionnée`, ligne de journal complétée + ligne « Fusion », sessions débloquées, bloc d'état du `README.md`.
- **Refusée** : sur `main`, ligne de la session à `🔴 À corriger`, ligne de journal complétée avec les défauts bloquants en une phrase.
