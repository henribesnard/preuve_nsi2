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

- **Démarrage** : `git fetch origin && git checkout <branche-de-la-PR> && git pull` (poste, VPS ou cloud).
- **Fin** : écrire le rapport **`rapports/26-deploiement-vps.recette.md`** d'après `rapports/MODELE.md`, avec les tableaux de `templates/rapport-recette.md` (une nouvelle recette ajoute une section « Recette n° X »). **Pousser ce seul fichier** sur la branche de la PR, puis publier le verdict en commentaire de la PR (`docs/PROCESSUS.md` §4).
