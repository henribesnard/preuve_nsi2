# Recette de la session 23 — Cadre des connecteurs

| Champ | Valeur |
| --- | --- |
| Session recettée | `sessions/23-cadre-connecteurs.md` |
| Environnement | `CLOUD` (Docker requis) |
| Secrets | aucun |

Tu es l'agent de recette. Tu ne modifies pas le code. Rapport poussé dans `rapports/23-cadre-connecteurs.recette.md` (seul fichier que tu peux modifier), verdict en commentaire de la PR.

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
| 1 | Tests verts | oui |
| 2 | Créer une connexion `demo`, l'exécuter : actifs, preuve et rattachements corrects | oui |
| 3 | Lire la table `connexion` en SQL : identifiants illisibles ; rechercher la valeur en clair dans les logs du worker : absente | oui |
| 4 | Lancer deux exécutions simultanées de la même connexion : une seule s'exécute | oui |
| 5 | Suivre `docs/CONNECTEURS.md` pour écrire un connecteur jouet en local (ne pas commiter) : faisable sans toucher au cœur | oui |
| 6 | Isolation RLS des connexions et exécutions | oui |

## Démarrage et fin de session

- **Démarrage** : `git fetch origin && git checkout <branche-de-la-PR> && git pull` (poste, VPS ou cloud).
- **Fin** : écrire le rapport **`rapports/23-cadre-connecteurs.recette.md`** d'après `rapports/MODELE.md`, avec les tableaux de `templates/rapport-recette.md` (une nouvelle recette ajoute une section « Recette n° X »). **Pousser ce seul fichier** sur la branche de la PR, puis publier le verdict en commentaire de la PR (`docs/PROCESSUS.md` §4).
