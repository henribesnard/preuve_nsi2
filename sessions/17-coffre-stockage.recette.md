# Recette de la session 17 — Coffre de preuves : stockage WORM chiffré

| Champ | Valeur |
| --- | --- |
| Session recettée | `sessions/17-coffre-stockage.md` |
| Environnement | `CLOUD` (Docker requis) |
| Secrets | aucun |

Tu es l'agent de recette. Tu ne modifies pas le code. Rapport poussé dans `rapports/17-coffre-stockage.recette.md` (seul fichier que tu peux modifier), verdict en commentaire de la PR.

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
| 2 | Avec le client `mc` de MinIO : versionnement et verrou d'objet actifs sur le bucket | oui |
| 3 | `mc rm` d'une preuve avec les identifiants applicatifs : refus | oui |
| 4 | Contenu brut dans MinIO chiffré ; empreinte en base = SHA-256 du fichier d'origine | oui |
| 5 | Altérer un octet de l'objet (avec l'administrateur MinIO, nouvelle version) : la lecture applicative refuse | oui |
| 6 | Aucune route de suppression (inspecter les routes API) | oui |
| 7 | Fichier exécutable renommé en `.pdf` : refusé | oui |
| 8 | Clé maître absente au démarrage : l'application refuse de démarrer avec un message clair | oui |

## Démarrage et fin de session

- **Démarrage** : `git fetch origin && git checkout <branche-de-la-PR> && git pull` (poste, VPS ou cloud).
- **Fin** : écrire le rapport **`rapports/17-coffre-stockage.recette.md`** d'après `rapports/MODELE.md`, avec les tableaux de `templates/rapport-recette.md` (une nouvelle recette ajoute une section « Recette n° X »). **Pousser ce seul fichier** sur la branche de la PR, puis publier le verdict en commentaire de la PR (`docs/PROCESSUS.md` §4).
