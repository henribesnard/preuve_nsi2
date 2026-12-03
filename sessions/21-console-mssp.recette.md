# Recette de la session 21 — Console MSSP et marque blanche

| Champ | Valeur |
| --- | --- |
| Session recettée | `sessions/21-console-mssp.md` |
| Environnement | `CLOUD` (Docker requis) |
| Secrets | aucun |

Tu es l'agent de recette. Tu ne modifies pas le code. Rapport poussé dans `rapports/21-console-mssp.recette.md` (seul fichier que tu peux modifier), verdict en commentaire de la PR.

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
| 2 | Isolation entre deux MSSP et entre clients (essais API avec identifiants d'un autre tenant) | oui |
| 3 | Portefeuille : recouper 2 clients à la main | oui |
| 4 | Invitation d'un utilisateur client : MFA imposée à sa première connexion | oui |
| 5 | Marque blanche sur interface client et PDF | oui |
| 6 | SVG malveillant (balise `script`, `onload`) refusé ou nettoyé | oui |
| 7 | Changement de contexte client : aucune donnée de l'ancien client visible (cache, navigation arrière) | oui |

## Démarrage et fin de session

- **Démarrage** : `git fetch origin && git checkout <branche-de-la-PR> && git pull` (poste, VPS ou cloud).
- **Fin** : écrire le rapport **`rapports/21-console-mssp.recette.md`** d'après `rapports/MODELE.md`, avec les tableaux de `templates/rapport-recette.md` (une nouvelle recette ajoute une section « Recette n° X »). **Pousser ce seul fichier** sur la branche de la PR, puis publier le verdict en commentaire de la PR (`docs/PROCESSUS.md` §4).
