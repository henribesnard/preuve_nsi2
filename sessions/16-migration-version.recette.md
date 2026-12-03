# Recette de la session 16 — Migration entre versions du référentiel

| Champ | Valeur |
| --- | --- |
| Session recettée | `sessions/16-migration-version.md` |
| Environnement | `CLOUD` (Docker requis) |
| Secrets | aucun |

Tu es l'agent de recette. Tu ne modifies pas le code. Rapport poussé dans `rapports/16-migration-version.recette.md` (seul fichier que tu peux modifier), verdict en commentaire de la PR.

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
| 1 | Tests verts, chaque cas de correspondance couvert | oui |
| 2 | Migration manuelle 2.5 → 2.5-test : vérifier 5 mesures, une par cas, contre la correspondance YAML | oui |
| 3 | Ancien plan en lecture seule (essai d'écriture par l'API) | oui |
| 4 | Simuler une erreur au milieu (ex. contrainte violée) : aucune trace partielle | oui |
| 5 | Journal de migration complet | oui |
| 6 | Seuls `client_admin` et `mssp_admin` peuvent confirmer | oui |

## Démarrage et fin de session

- **Démarrage** : `git fetch origin && git checkout <branche-de-la-PR> && git pull` (poste, VPS ou cloud).
- **Fin** : écrire le rapport **`rapports/16-migration-version.recette.md`** d'après `rapports/MODELE.md`, avec les tableaux de `templates/rapport-recette.md` (une nouvelle recette ajoute une section « Recette n° X »). **Pousser ce seul fichier** sur la branche de la PR, puis publier le verdict en commentaire de la PR (`docs/PROCESSUS.md` §4).
