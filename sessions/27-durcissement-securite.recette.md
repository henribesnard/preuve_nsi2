# Recette de la session 27 — Durcissement sécurité, RGPD et réversibilité

| Champ | Valeur |
| --- | --- |
| Session recettée | `sessions/27-durcissement-securite.md` |
| Environnement | `CLOUD` (Docker requis) |
| Secrets | aucun |

Tu es l'agent de recette. Tu ne modifies pas le code. Rapport selon `templates/rapport-recette.md`, en commentaire de la PR.

## Préparation

Partir d'un clone propre de la branche de la PR, dans l'environnement indiqué ci-dessus :

```bash
git fetch origin <branche> && git checkout FETCH_HEAD
cp .env.example .env    # valeurs factices de dev ; secrets éventuels fournis par l'environnement
pnpm install --frozen-lockfile && pnpm infra:up && pnpm db:migrate && pnpm db:seed && pnpm dev:utilisateurs
pnpm lint && pnpm typecheck && pnpm test && pnpm test:e2e
```

Puis rejouer les commandes de la section « Comment vérifier » de la PR.

## Checklist spécifique

| # | Vérification | Bloquant |
| --- | --- | --- |
| 1 | CI verte ; gitleaks, audit et Semgrep réellement exécutés (lire les journaux) | oui |
| 2 | Choisir 5 routes au hasard et tenter l'accès inter-tenant à la main : refus | oui |
| 3 | En-têtes de sécurité présents sur pages et API | oui |
| 4 | Limitation de débit : 50 tentatives de connexion rapides → blocage temporaire | oui |
| 5 | Export / réimport d'une organisation fictive : complet, empreintes identiques | oui |
| 6 | Purge : données expirées supprimées, preuves intactes | oui |
| 7 | Le modèle de menaces couvre au moins les 5 scénarios listés | oui |

## Essais négatifs

- Envoyer un fichier de 1 Go au dépôt de preuve, un CSV de 1 million de lignes, une requête sans jeton CSRF : refus propres.
