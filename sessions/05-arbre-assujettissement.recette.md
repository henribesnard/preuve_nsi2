# Recette de la session 05 — Arbre d'assujettissement

| Champ | Valeur |
| --- | --- |
| Session recettée | `sessions/05-arbre-assujettissement.md` |
| Environnement | `CLOUD-WEB` |
| Secrets | aucun |

Tu es l'agent de recette. Tu ne modifies pas les données. Rapport poussé dans `rapports/05-arbre-assujettissement.recette.md` (seul fichier que tu peux modifier), verdict en commentaire de la PR.

## Préparation

```bash
git fetch origin && git checkout <branche> && git pull
pnpm install --frozen-lockfile && pnpm referentiel:valider && pnpm test
```

## Checklist spécifique

| # | Vérification | Bloquant |
| --- | --- | --- |
| 1 | Validation et cas-tests verts en CI | oui |
| 2 | Les 18 secteurs des annexes I et II sont présents, vérifiés sur EUR-Lex | oui |
| 3 | Seuils PME vérifiés sur la recommandation 2003/361 | oui |
| 4 | Écrire **5 cas supplémentaires** (dont 2 limites) et les passer à l'évaluateur : résultats cohérents avec la directive | oui |
| 5 | Chaque règle a une base citée ; règles dépendantes de la CMP marquées | oui |
| 6 | Mentions « auto-évaluation, pas un avis juridique » présentes ; aucune formulation d'avis personnalisé | oui |
| 7 | Champs de pré-enregistrement sourcés ou marqués `non vérifié` | non |

## Essais négatifs

- Entrées incomplètes ou contradictoires (secteur absent, effectif négatif) : l'évaluateur doit refuser ou conclure « à approfondir », jamais planter silencieusement.

## Démarrage et fin de session

- **Démarrage** : `git fetch origin && git checkout <branche-de-la-PR> && git pull` (poste, VPS ou cloud).
- **Fin** : écrire le rapport **`rapports/05-arbre-assujettissement.recette.md`** d'après `rapports/MODELE.md`, avec les tableaux de `templates/rapport-recette.md` (une nouvelle recette ajoute une section « Recette n° X »). **Pousser ce seul fichier** sur la branche de la PR, puis publier le verdict en commentaire de la PR (`docs/PROCESSUS.md` §4).
