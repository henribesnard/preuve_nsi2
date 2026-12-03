# Recette de la session 27b — RGPD et réversibilité

| Champ | Valeur |
| --- | --- |
| Session recettée | `sessions/27b-rgpd-reversibilite.md` |
| Environnement | `CLOUD` (Docker requis) |
| Secrets | aucun |

Tu es l'agent de recette. Tu ne modifies pas le code. Rapport selon `templates/rapport-recette.md`, en commentaire de la PR.

## Préparation

Partir d'un clone propre de la branche de la PR, dans l'environnement indiqué ci-dessus :

```bash
git fetch origin <branche> && git checkout FETCH_HEAD
cp .env.example .env    # valeurs factices de dev
pnpm install --frozen-lockfile && pnpm infra:up && pnpm db:migrate && pnpm db:seed && pnpm dev:utilisateurs
pnpm lint && pnpm typecheck && pnpm test && pnpm test:e2e
```

Puis rejouer les commandes de la section « Comment vérifier » de la PR.

## Checklist spécifique

| # | Vérification | Bloquant |
| --- | --- | --- |
| 1 | Tests verts | oui |
| 2 | Export / réimport d'une organisation fictive dans un autre MSSP : complet, empreintes identiques | oui |
| 3 | Purge avec horloge simulée : données expirées supprimées, preuves et journal d'audit intacts | oui |
| 4 | Export refusé pour `client_contributeur` et `auditeur` (essai API) | oui |
| 5 | Lien de téléchargement de l'export expiré : refusé | oui |
| 6 | Registre des traitements présent et marqué « à relire par un avocat » | non |

## Essais négatifs

- Archive d'export modifiée (une preuve altérée) : le réimport refuse et dit quelle preuve.
