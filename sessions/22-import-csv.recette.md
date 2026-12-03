# Recette de la session 22 — Import CSV / XLSX tolérant

| Champ | Valeur |
| --- | --- |
| Session recettée | `sessions/22-import-csv.md` |
| Environnement | `CLOUD` (Docker requis) |
| Secrets | aucun |

Tu es l'agent de recette. Tu ne modifies pas le code. Rapport poussé dans `rapports/22-import-csv.recette.md` (seul fichier que tu peux modifier), verdict en commentaire de la PR.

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
| 2 | Importer les deux inventaires fictifs par l'interface : résultats conformes à `DEFAUTS.md` | oui |
| 3 | Fabriquer 3 fichiers pièges (colonnes en double, encodage mixte, 10 000 lignes) : comportement maîtrisé | oui |
| 4 | Réimport sans doublon | oui |
| 5 | Données personnelles ignorées par défaut | oui |
| 6 | Injection CSV neutralisée dans les rapports exportés | oui |
| 7 | Import scanner → preuve dans le coffre avec empreinte | oui |

## Démarrage et fin de session

- **Démarrage** : `git fetch origin && git checkout <branche-de-la-PR> && git pull` (poste, VPS ou cloud).
- **Fin** : écrire le rapport **`rapports/22-import-csv.recette.md`** d'après `rapports/MODELE.md`, avec les tableaux de `templates/rapport-recette.md` (une nouvelle recette ajoute une section « Recette n° X »). **Pousser ce seul fichier** sur la branche de la PR, puis publier le verdict en commentaire de la PR (`docs/PROCESSUS.md` §4).
