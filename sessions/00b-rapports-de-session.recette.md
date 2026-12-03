# Recette de la session 00b — Rapports de fin de session et démarrage sur poste

| Champ | Valeur |
| --- | --- |
| Session recettée | `sessions/00b-rapports-de-session.md` |
| Environnement | `CLOUD` |
| Secrets | aucun |

Tu es l'agent de recette. Tu n'as pas rédigé ces changements. Tu ne modifies que ton fichier de rapport `rapports/00b-rapports-de-session.recette.md`. Rapport selon `rapports/MODELE.md`, poussé sur la branche de la PR et résumé en commentaire de la PR (`docs/PROCESSUS.md` §4).

## Préparation

```bash
git fetch origin <branche-de-la-PR> && git checkout <branche-de-la-PR>
```

## Checklist spécifique

| # | Vérification | Bloquant |
| --- | --- | --- |
| 1 | Chaque fichier de `sessions/` contient « Démarrage et fin de session » avec le bon chemin de rapport (`rapports/<même nom>.md`) — vérifier par script | oui |
| 2 | `rapports/MODELE.md` couvre : ce qui a été fait, état, écarts, prochaine étape, environnement et durée | oui |
| 3 | `PROCESSUS.md` : rapport de dev dans la PR ; rapport de recette poussé sur la branche de la PR (seul fichier autorisé) ; repli si la poussée est impossible | oui |
| 4 | Environnement `POSTE` décrit, avec `git pull` sur `main` avant toute session | oui |
| 5 | `CLAUDE.md` mentionne le rapport obligatoire et le démarrage sur poste | oui |
| 6 | Tous les liens relatifs valides ; ROADMAP et README cohérents (00b `✅`, prochaine session 01) | oui |
| 7 | Aucun secret | oui |

## Démarrage et fin de session

- **Démarrage** : `git checkout main && git pull origin main`, lire les passes précédentes de la session dans le « Journal des passes » de `ROADMAP.md`, puis y ajouter sur `main` ta ligne « Recette n° X », résultat « en cours » (`docs/PROCESSUS.md` §5). Ensuite `git fetch origin && git checkout <branche-de-la-PR> && git pull`.
- **Rapport** : écrire **`rapports/00b-rapports-de-session.recette.md`** d'après `rapports/MODELE.md`, avec les tableaux de `templates/rapport-recette.md` (une nouvelle recette ajoute une section « Recette n° X »). **Pousser ce seul fichier** sur la branche de la PR, puis publier le verdict en commentaire de la PR (`docs/PROCESSUS.md` §4).
- **Validée** (`VALIDÉE` ou `VALIDÉE AVEC RÉSERVES`) : **fusionner la PR toi-même** (squash, CI verte, sans conflit ; `docs/PROCESSUS.md` §7), puis sur `main` : ligne de la session à `✅ Fusionnée`, ligne de journal complétée + ligne « Fusion », sessions débloquées, bloc d'état du `README.md`.
- **Refusée** : sur `main`, ligne de la session à `🔴 À corriger`, ligne de journal complétée avec les défauts bloquants en une phrase.
