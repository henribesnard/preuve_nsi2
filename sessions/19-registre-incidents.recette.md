# Recette de la session 19 — Registre des incidents

| Champ | Valeur |
| --- | --- |
| Session recettée | `sessions/19-registre-incidents.md` |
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
| 1 | Tests verts | oui |
| 2 | Créer l'incident important fictif : échéances affichées correctes (vérification à la main en heure de Paris) | oui |
| 3 | Brouillons 24 h, 72 h, 1 mois : complets, bandeau présent | oui |
| 4 | Recherche dans le code de tout envoi vers l'ANSSI / CERT-FR : aucun | oui |
| 5 | Alertes avant échéance dans Mailpit, sans doublon | oui |
| 6 | Qualification : un cas « important » et un « non important » donnent le bon résultat avec critères cités | oui |
| 7 | Isolation RLS | oui |
