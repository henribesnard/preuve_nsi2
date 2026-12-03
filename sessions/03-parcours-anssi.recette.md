# Recette de la session 03 — Parcours ANSSI

| Champ | Valeur |
| --- | --- |
| Session recettée | `sessions/03-parcours-anssi.md` |
| Environnement | `CLOUD-WEB` |
| Secrets | aucun |

Tu es l'agent de recette. Tu ne modifies pas les données. Rapport selon `templates/rapport-recette.md`, en commentaire de la PR.

## Préparation

```bash
git fetch origin <branche> && git checkout FETCH_HEAD
pnpm install --frozen-lockfile && pnpm referentiel:valider
```

## Checklist spécifique

| # | Vérification | Bloquant |
| --- | --- | --- |
| 1 | Validation au schéma verte | oui |
| 2 | Nombres (mesures, modules, étapes) conformes à la source ou écart expliqué | oui |
| 3 | 10 mesures et 3 étapes tirées au hasard : présentes à la source citée, résumé fidèle | oui |
| 4 | Sources datées dans `NOTES.md` | oui |
| 5 | Aucun contenu non sourcé (chaque élément a une référence) | oui |
