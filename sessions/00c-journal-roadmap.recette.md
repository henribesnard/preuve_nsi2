# Recette de la session 00c — ROADMAP journal commun et fusion par la recette

| Champ | Valeur |
| --- | --- |
| Session recettée | `sessions/00c-journal-roadmap.md` |
| Environnement | `CLOUD` (ou `POSTE`) |
| Secrets | aucun |

Tu es l'agent de recette. Tu n'as pas rédigé ces changements. Tu ne modifies que ton rapport `rapports/00c-journal-roadmap.recette.md`, poussé sur la branche de la PR, avec le verdict en commentaire. **Si tu valides, tu fusionnes la PR toi-même** (la règle que cette PR introduit), puis tu complètes le journal de `ROADMAP.md` sur `main` (ligne 00c à `✅ Fusionnée`, ta passe de recette, ligne « Fusion »).

## Préparation

```bash
git fetch origin && git checkout <branche-de-la-PR> && git pull
```

## Checklist spécifique

| # | Vérification | Bloquant |
| --- | --- | --- |
| 1 | `docs/PROCESSUS.md` §5 : qui, quand, comment (commandes `git worktree`), repli si `main` est inaccessible | oui |
| 2 | Numérotation des passes définie et appliquée dans le journal | oui |
| 3 | Fusion par la recette : conditions vérifiables (§7), cohérente dans `CLAUDE.md`, `PROCESSUS.md`, `README.md`, le modèle de PR et les prompts ; aucun texte ne dit encore que seul l'utilisateur fusionne | oui |
| 4 | Chaque prompt de `sessions/` : section « Démarrage et fin de session » à jour, chemins de rapport exacts (vérifier par script) | oui |
| 5 | Journal de 00, 00b, 01 : recouper avec les commits, les commentaires des PR #1, #2, #3 et les rapports | oui |
| 6 | État de la 01 dans le tableau conforme à la réalité au moment de la recette (PR #3 fusionnée ou non) | oui |
| 7 | Liens relatifs valides ; aucun secret | oui |

## Démarrage et fin de session

- **Démarrage** : `git checkout main && git pull origin main`, lire le journal, puis `git fetch origin && git checkout <branche-de-la-PR> && git pull`. (Pour cette recette seulement, la ligne de journal de début s'écrit dans le rapport, puisque la règle n'est pas encore sur `main`.)
- **Fin** : pousser `rapports/00c-journal-roadmap.recette.md`, verdict en commentaire. Validée : fusionner (squash), puis sur `main` compléter le journal de `ROADMAP.md`. Refusée : le signaler en commentaire.
