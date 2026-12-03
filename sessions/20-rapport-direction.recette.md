# Recette de la session 20 — Rapport pour la direction

| Champ | Valeur |
| --- | --- |
| Session recettée | `sessions/20-rapport-direction.md` |
| Environnement | `CLOUD` (Docker requis, Chromium) |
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
| 2 | Générer un rapport et le lire : sections complètes, chiffres cohérents avec l'écran du plan | oui |
| 3 | `sha256sum` du PDF téléchargé = empreinte en base | oui |
| 4 | Le PDF ne peut pas être supprimé du coffre | oui |
| 5 | Rapport d'un client inaccessible à un autre client | oui |
| 6 | Mentions obligatoires présentes ; aucune « certification » | oui |
| 7 | Rendu correct des accents, tableaux et sauts de page (inspection visuelle d'une capture) | non |
