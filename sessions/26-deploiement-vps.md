# Session 26 — Déploiement de démonstration sur le VPS

| Champ | Valeur |
| --- | --- |
| Phase | 1 — MVP |
| Dépend de | 21, H07 (VPS, domaine, Brevo) |
| Environnement | `VPS` (Claude Code lancé sur le VPS par l'utilisateur) |
| Secrets | sur le poste de l'utilisateur (connexion SSH) : `VPS_HOST`, `VPS_SSH_USER` ; dans `/opt/preuve-nis2/.env` sur le VPS : `DEMO_DOMAIN`, `ACME_EMAIL`, `POSTGRES_PASSWORD`, `POSTGRES_APP_PASSWORD`, `MINIO_ROOT_USER`, `MINIO_ROOT_PASSWORD`, `KEYCLOAK_ADMIN`, `KEYCLOAK_ADMIN_PASSWORD`, `AUTH_SECRET`, `KEYCLOAK_CLIENT_SECRET`, `PREUVES_MASTER_KEY`, `CONNECTEURS_MASTER_KEY`, `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASSWORD`, `SMTP_FROM`, `BACKUP_TARGET` |
| Branche | `session/26-deploiement-vps` |
| Recette | `sessions/26-deploiement-vps.recette.md` (sur le VPS) |

## Objectif

Rendre l'application accessible en HTTPS sur le VPS pour les démonstrations et les premiers pilotes, avec sauvegardes testées. L'infrastructure est décrite en code et portable vers OVHcloud ou Scaleway (région France) pour la production.

## Entrées

- `infra/docker-compose.dev.yml`, `.env.example`, `docs/ENVIRONNEMENTS.md`. Étude § « Hébergement », § « Prérequis — Services et abonnements », § « Sécurité de l'outil ».

## Livrables

1. `infra/vps/docker-compose.yml` : web, worker, Postgres, MinIO (verrou d'objet en mode `COMPLIANCE`), Keycloak (mode production), proxy inverse avec TLS Let's Encrypt automatique (Caddy ou Traefik, ADR).
2. `infra/vps/deployer.sh` : construit ou récupère les images, applique les migrations, redémarre sans perte ; idempotent.
3. `infra/vps/verifier-env.sh` : vérifie la présence de chaque variable requise (sans l'afficher) et les droits du fichier `.env` (`600`).
4. Sauvegardes : `pg_dump` quotidien chiffré + réplication MinIO vers `BACKUP_TARGET` ; rétention ; **procédure de restauration testée** et chronométrée dans `docs/EXPLOITATION.md`.
5. Durcissement de base documenté et vérifié : SSH par clé uniquement, pare-feu (80, 443, SSH), mises à jour automatiques de sécurité, seuls 80/443 exposés publiquement (Postgres, MinIO, console Keycloak non exposés).
6. Courriels via Brevo (SMTP), journaux applicatifs avec rotation.
7. `docs/EXPLOITATION.md` : déployer, mettre à jour, restaurer, faire tourner les clés.

## Hors périmètre

Production managée (OVHcloud / Scaleway) : à planifier après la porte MVP. SecNumCloud (phase 3).

## Critères d'acceptation

- [ ] `https://$DEMO_DOMAIN` répond avec un certificat valide ; note A au minimum sur un test TLS public.
- [ ] Connexion avec MFA d'un compte de démonstration ; parcours principal fonctionnel.
- [ ] Depuis l'extérieur, seuls 80 et 443 répondent (balayage de ports depuis une autre machine ou service en ligne).
- [ ] Restauration complète testée sur une base vide : données et preuves retrouvées, empreintes vérifiées.
- [ ] Aucune valeur de `.env` dans le dépôt, les logs de déploiement ou la PR.

## Démarrage et fin de session

- **Démarrage** : `git checkout main && git pull origin main`, lire les passes précédentes de la session dans le « Journal des passes » de `ROADMAP.md`, puis y ouvrir ta passe sur `main` (ligne de la session à `🔵 En cours`, ligne de journal résultat « en cours » ; `docs/PROCESSUS.md` §5). Ensuite `git checkout -b session/26-deploiement-vps` (ou, pour une correction, `git checkout session/26-deploiement-vps && git pull`).
- **Pendant** : la PR ne modifie ni `ROADMAP.md` ni le bloc d'état du `README.md`.
- **Fin** : écrire le rapport **`rapports/26-deploiement-vps.md`** d'après `rapports/MODELE.md` et le pousser sur la branche, même si la session est bloquée (une correction ajoute une section « Correction n° X »). Puis sur `main` : ligne de la session à `🟡 En recette` (ou `⏸ Bloquée`) avec le numéro de PR, ligne de journal complétée (`docs/PROCESSUS.md` §3). Ne jamais fusionner.
