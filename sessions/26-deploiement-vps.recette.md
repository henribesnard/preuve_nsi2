# Recette de la session 26 — Déploiement de démonstration sur le VPS

| Champ | Valeur |
| --- | --- |
| Session recettée | `sessions/26-deploiement-vps.md` |
| Environnement | `VPS` (Claude Code lancé sur le VPS par l'utilisateur) |
| Secrets | ceux de la session : `VPS_HOST`, `VPS_SSH_USER` (connexion), le reste déjà présent dans `/opt/preuve-nis2/.env` |

Tu es l'agent de recette. Tu ne modifies pas le code ni la configuration du serveur (sauf l'exercice de restauration, sur une base de test séparée). Rapport poussé dans `rapports/26-deploiement-vps.recette.md` (seul fichier que tu peux modifier), verdict en commentaire de la PR, **sans** aucune valeur de secret ni adresse IP.

## Préparation

Partir d'un clone propre de la branche de la PR, dans l'environnement indiqué ci-dessus :

```bash
git fetch origin && git checkout <branche> && git pull
sudo infra/vps/verifier-env.sh   # ne doit afficher aucune valeur
```

Puis rejouer les commandes de la section « Comment vérifier » de la PR.

## Checklist spécifique

| # | Vérification | Bloquant |
| --- | --- | --- |
| 1 | `infra/vps/verifier-env.sh` passe ; `.env` en `600` | oui |
| 2 | HTTPS valide ; en-têtes de sécurité présents | oui |
| 3 | Ports exposés : uniquement 80 et 443 (et SSH restreint) | oui |
| 4 | Redéployer avec `deployer.sh` deux fois : aucune interruption longue, aucune perte | oui |
| 5 | Exercice de restauration suivi à la lettre depuis `docs/EXPLOITATION.md` : réussi, durée notée | oui |
| 6 | Verrou d'objet en `COMPLIANCE` sur le bucket de preuves | oui |
| 7 | Courriel de relance reçu via Brevo sur une adresse de test de l'utilisateur | non |

## Démarrage et fin de session

- **Démarrage** : `git checkout main && git pull origin main`, lire les passes précédentes de la session dans le « Journal des passes » de `ROADMAP.md`, puis y ajouter sur `main` ta ligne « Recette n° X », résultat « en cours » (`docs/PROCESSUS.md` §5). Ensuite `git fetch origin && git checkout <branche-de-la-PR> && git pull`.
- **Rapport** : écrire **`rapports/26-deploiement-vps.recette.md`** d'après `rapports/MODELE.md`, avec les tableaux de `templates/rapport-recette.md` (une nouvelle recette ajoute une section « Recette n° X »). **Pousser ce seul fichier** sur la branche de la PR, puis publier le verdict en commentaire de la PR (`docs/PROCESSUS.md` §4).
- **Validée** (`VALIDÉE` ou `VALIDÉE AVEC RÉSERVES`) : **fusionner la PR toi-même** (squash, CI verte, sans conflit ; `docs/PROCESSUS.md` §7), puis sur `main` : ligne de la session à `✅ Fusionnée`, ligne de journal complétée + ligne « Fusion », sessions débloquées, bloc d'état du `README.md`.
- **Refusée** : sur `main`, ligne de la session à `🔴 À corriger`, ligne de journal complétée avec les défauts bloquants en une phrase.
