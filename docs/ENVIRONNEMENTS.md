# Environnements d'exécution des sessions

Chaque fichier de session indique **un** environnement parmi ceux ci-dessous, et les **noms** des secrets nécessaires. Aucune valeur de secret n'apparaît jamais dans le dépôt : les valeurs sont saisies par l'utilisateur dans les paramètres de l'environnement (cloud) ou dans un fichier `.env` hors dépôt (VPS).

La session de recette utilise **le même environnement** que la session qu'elle recette.

## Vue d'ensemble

| Code | Où | Pour quoi | Accès réseau | Secrets |
| --- | --- | --- | --- | --- |
| `POSTE` | Le poste de l'utilisateur, Claude Code en local | Remplace `CLOUD` et `CLOUD-WEB` quand l'utilisateur développe en local | Internet du poste | aucun (ou les mêmes que la session, dans un `.env` local) |
| `CLOUD` | Claude Code sur le web (conteneur cloud éphémère) | Données, code, tests avec Docker local (Postgres, MinIO, Keycloak, Mailpit) | Gestionnaires de paquets + registres d'images Docker | aucun |
| `CLOUD-WEB` | Comme `CLOUD` | Sessions de contenu qui lisent des sources officielles | + domaines officiels (liste ci-dessous) | aucun |
| `CLOUD-ENTRA` | Comme `CLOUD` | Connecteur Entra ID contre un vrai tenant de test | + Microsoft Graph et login Microsoft | `ENTRA_TEST_*` |
| `CLOUD-DOCKER` | Comme `CLOUD` | Alternative au VPS pour une instance GLPI jetable | + registres Docker | `GLPI_*` (valeurs de test générées localement) |
| `VPS` | Le VPS de l'utilisateur, Claude Code lancé en SSH (ou en Remote Control) | Instance GLPI de test, déploiement de démonstration, TLS, sauvegardes | Internet | `VPS_*`, `GLPI_*`, `SMTP_*`, clés maîtres |

Toute session `CLOUD` ou `CLOUD-WEB` peut être menée sur le **poste** de l'utilisateur (`POSTE`). Les sessions `CLOUD-ENTRA` aussi, si les variables `ENTRA_TEST_*` sont dans un `.env` local. Les sessions `VPS` restent sur le VPS.

Aucune session jusqu'au MVP n'a besoin d'une **clé d'API d'IA** : l'aide à la rédaction par IA (Mistral, `MISTRAL_API_KEY`) est en V1.

## `POSTE` — poste de l'utilisateur

**Prérequis** (à vérifier par l'agent en début de session, sans rien installer de sa propre initiative) : `git`, Node 22, pnpm (`corepack enable`), Docker (Docker Desktop ou moteur Docker) à partir de la session 10, Chromium via Playwright pour les sessions 08, 20 et 28, accès GitHub en écriture au dépôt (SSH ou `gh auth login`).

**Démarrage obligatoire de toute session sur le poste** :

```bash
cd <dossier-du-dépôt>          # premier usage : git clone https://github.com/henribesnard/preuve_nsi2.git
git checkout main && git pull origin main
git status                     # doit être propre ; sinon s'arrêter et demander à l'utilisateur
git checkout -b session/NN-nom # pour une session de développement
```

Pour une recette : `git fetch origin && git checkout <branche-de-la-PR> && git pull`.

**Secrets** : dans un fichier `.env` local à la racine (ignoré par git), jamais commité ni affiché. L'agent vérifie leur présence, pas leur valeur.

**Fin de session** : pousser la branche et le rapport (`git push -u origin session/NN-nom`), et la mise à jour du journal de `ROADMAP.md` sur `main` (`docs/PROCESSUS.md` §5). Rien ne doit rester seulement sur le poste.

## `CLOUD` — Claude Code sur le web, sans secret

Constaté le 03/12/2026 dans le conteneur cloud : Node 22, pnpm, Docker, Java et Chromium (Playwright) sont préinstallés. À revérifier en début de session (`node -v`, `pnpm -v`, `docker info`).

**Configuration à faire une fois par l'utilisateur** (Paramètres du projet → Environnement cloud → roue dentée) :

- **Accès réseau** : niveau par défaut (gestionnaires de paquets autorisés). Si un `docker pull` échoue, ajouter dans *Allowed domains* : `registry-1.docker.io`, `auth.docker.io`, `production.cloudflare.docker.com`, `quay.io`, `cdn01.quay.io` (Keycloak), `ghcr.io`.
- **Script d'installation** (facultatif) : `corepack enable`.
- **Secrets** : aucun.

Le conteneur est éphémère : tout ce qui doit rester est commité et poussé sur la branche de session.

## `CLOUD-WEB` — accès aux sources officielles

Comme `CLOUD`, plus ces domaines autorisés :

| Domaine | Pourquoi |
| --- | --- |
| `cyber.gouv.fr`, `messervices.cyber.gouv.fr` | ReCyF, parcours NIS2, MesServicesCyber |
| `www.cert.ssi.gouv.fr` | Formulaire et consignes de déclaration d'incident |
| `eur-lex.europa.eu` | Directive 2022/2555, règlement 2024/2690, recommandation 2003/361 |
| `www.legifrance.gouv.fr`, `www.assemblee-nationale.fr`, `www.senat.fr` | Texte de la loi Résilience |

Si une source reste inaccessible (blocage réseau, page derrière authentification), l'agent **s'arrête** et le signale ; l'utilisateur peut alors déposer le document dans le dossier partagé du projet, et la session le lit depuis `sources/` (ignoré par git, jamais commité).

## `CLOUD-ENTRA` — tenant Entra ID de test

Prérequis humain : **H06** (voir [`JALONS-HUMAINS.md`](JALONS-HUMAINS.md)).

Domaines à autoriser en plus : `login.microsoftonline.com`, `graph.microsoft.com`.

| Variable | Contenu |
| --- | --- |
| `ENTRA_TEST_TENANT_ID` | Identifiant du tenant de test (jamais un tenant de production) |
| `ENTRA_TEST_CLIENT_ID` | Identifiant de l'application multi-tenant inscrite pour Preuve NIS2 |
| `ENTRA_TEST_CLIENT_SECRET` | Secret client de cette application (durée courte, à révoquer après le MVP) |

À saisir comme *secrets réseau* ou variables d'environnement de l'environnement cloud. L'agent vérifie leur **présence** (`test -n "$ENTRA_TEST_TENANT_ID"`), jamais leur valeur.

## `CLOUD-DOCKER` — instance GLPI jetable

Alternative au `VPS` pour la session 25 si l'utilisateur préfère ne pas l'utiliser : GLPI 11 et sa base tournent en Docker dans le conteneur cloud. Les identifiants de test sont **générés par la session** et ne sortent pas du conteneur. Domaines : ceux de `CLOUD` pour Docker. Limite : l'instance disparaît avec le conteneur, la recette la recrée avec le même script.

## `VPS` — serveur de l'utilisateur

Prérequis humain : **H07**.

L'utilisateur se connecte en SSH au VPS et lance Claude Code dans le dossier du dépôt cloné (`/opt/preuve-nis2`), ou démarre une session Remote Control depuis l'application. Comme sur le poste, la session commence par `git checkout main && git pull origin main`. Les secrets vivent dans `/opt/preuve-nis2/.env` (propriétaire root, `chmod 600`), **hors dépôt** (`.env` est dans `.gitignore`).

| Variable | Contenu | Utilisée par |
| --- | --- | --- |
| `VPS_HOST`, `VPS_SSH_USER` | Adresse et compte SSH (la clé privée reste sur le poste de l'utilisateur) | 26, 28 (documentation des commandes) |
| `DEMO_DOMAIN` | Nom de domaine de démonstration (ex. `demo.exemple.fr`) | 26 |
| `ACME_EMAIL` | Adresse pour Let's Encrypt | 26 |
| `POSTGRES_PASSWORD`, `POSTGRES_APP_PASSWORD` | Mots de passe Postgres (super-utilisateur et rôle applicatif) | 26 |
| `MINIO_ROOT_USER`, `MINIO_ROOT_PASSWORD` | Administration MinIO | 26 |
| `KEYCLOAK_ADMIN`, `KEYCLOAK_ADMIN_PASSWORD` | Administration Keycloak | 26 |
| `AUTH_SECRET`, `KEYCLOAK_CLIENT_SECRET` | Session web et client OIDC | 26 |
| `PREUVES_MASTER_KEY` | Clé maître (KEK) qui chiffre les clés de chiffrement par tenant | 26 |
| `CONNECTEURS_MASTER_KEY` | Clé maître qui chiffre les identifiants des connecteurs | 26 |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASSWORD`, `SMTP_FROM` | Brevo (offre gratuite) pour relances et alertes | 26 |
| `GLPI_BASE_URL` | URL de l'instance GLPI 11 de test | 25 |
| `GLPI_OAUTH_CLIENT_ID`, `GLPI_OAUTH_CLIENT_SECRET` | Client OAuth2 de l'API v2 de GLPI | 25 |
| `GLPI_API_USERNAME`, `GLPI_API_PASSWORD` | Compte technique GLPI de test | 25 |
| `GLPI_APP_TOKEN`, `GLPI_USER_TOKEN` | API v1 (repli) | 25 |
| `BACKUP_TARGET` | Destination des sauvegardes hors VPS (ex. stockage objet distinct) | 26 |

Les clés maîtres se génèrent sur le VPS (`openssl rand -base64 32`) et ne quittent pas le serveur.

## Variables applicatives (toutes sessions à partir de 10)

Le fichier `.env.example` (créé en session 10) liste **toutes** les variables avec des valeurs factices de développement local, jamais des valeurs réelles. Chaque session qui ajoute une variable la déclare dans `.env.example` et dans ce document.

## Réservé à la V1 (hors MVP)

| Variable | Usage |
| --- | --- |
| `MISTRAL_API_KEY` | Aide à la rédaction par IA (API Mistral, hébergement UE) |
| `EIDAS_TSA_URL`, `EIDAS_TSA_CREDENTIALS` | Horodatage qualifié des rapports |
| `GOOGLE_OIDC_CLIENT_ID`, `GOOGLE_OIDC_CLIENT_SECRET`, `ENTRA_SSO_CLIENT_ID`, `ENTRA_SSO_CLIENT_SECRET` | SSO des utilisateurs via Keycloak (fédération d'identité) |
