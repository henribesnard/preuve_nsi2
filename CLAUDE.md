# Règles pour tout agent travaillant sur Preuve NIS2

Ce fichier est lu automatiquement par Claude Code. Il s'applique à **toutes** les sessions, de développement comme de recette.

## Avant de commencer

1. Lis `README.md` (état du projet), `ROADMAP.md` (sessions et dépendances) et `docs/PROCESSUS.md` (cycle d'une session).
2. Lis le fichier de session qu'on t'a confié (`sessions/NN-nom.md` ou `sessions/NN-nom.recette.md`). C'est ton seul périmètre.
3. Vérifie que **toutes les dépendances** de ta session sont `✅ Fusionnée` dans `ROADMAP.md` et que les jalons humains bloquants sont levés. Sinon, arrête-toi et signale-le, sans rien coder.
4. Vérifie que ton environnement correspond à celui exigé par la session (`docs/ENVIRONNEMENTS.md`) : variables présentes (sans jamais afficher leur valeur), accès réseau, Docker. S'il manque quelque chose, arrête-toi et dis précisément quoi (nom de variable, domaine réseau).

## Règles de travail

- **Périmètre** : ne fais que ce que décrit ta session. Ce qui est hors périmètre va dans la section « Suites proposées » de la PR, pas dans le code.
- **Langue** : documentation, messages de commit, PR et interfaces en français. Identifiants de code : voir `docs/ARCHITECTURE.md`.
- **Secrets** : jamais de valeur de secret dans le dépôt, les logs, les PR ou les commentaires. Seuls les **noms** de variables apparaissent (`.env.example`).
- **Dépôt public** : aucune donnée réelle de client, aucun document tiers dont la licence n'est pas confirmée. Les sources téléchargées vont dans `sources/` (ignoré par git).
- **Ne rien inventer** : contenu réglementaire, champs d'API, versions de bibliothèques se vérifient à la source (documentation officielle, recherche web). Tout ce qui n'a pas pu être vérifié est marqué `non vérifié` et listé dans la PR.
- **Tests** : tout code livré est couvert par des tests automatisés exécutés en CI. On ne désactive, n'ignore ni ne supprime jamais un test pour obtenir une CI verte.
- **Multi-tenant** : toute nouvelle table métier porte `tenant_id` et une politique RLS (voir `docs/ARCHITECTURE.md`). Un test le vérifie automatiquement à partir de la session 11.
- **Auto-évaluation** : aucun écran, PDF ou texte ne présente un résultat comme un avis juridique, une garantie de conformité ou une « certification ANSSI ».

## Fin de session

- Développement : suis `docs/PROCESSUS.md` §3 (PR avec le modèle, mise à jour de `ROADMAP.md` et du bloc d'état du `README.md` dans la même PR).
- Recette : suis `docs/PROCESSUS.md` §4 (rapport selon `templates/rapport-recette.md`, publié en commentaire de la PR). **L'agent de recette ne corrige jamais le code** qu'il recette.
- **Ne fusionne jamais une PR toi-même**, sauf instruction explicite de l'utilisateur dans ta session.
