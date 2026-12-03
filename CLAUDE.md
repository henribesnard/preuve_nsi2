# Règles pour tout agent travaillant sur Preuve NIS2

Ce fichier est lu automatiquement par Claude Code. Il s'applique à **toutes** les sessions, de développement comme de recette.

## Avant de commencer

0. **Synchronise le dépôt.** Sur le poste de l'utilisateur ou le VPS : `git checkout main && git pull origin main` avant toute autre action (pour une recette : `git fetch origin` puis `git checkout <branche-de-la-PR> && git pull`). En cloud, le dépôt est cloné à jour ; vérifie-le avec `git fetch origin main && git status`.
1. Lis `README.md` (état du projet), `ROADMAP.md` (sessions et dépendances) et `docs/PROCESSUS.md` (cycle d'une session).
2. Lis le fichier de session qu'on t'a confié (`sessions/NN-nom.md` ou `sessions/NN-nom.recette.md`). C'est ton seul périmètre.
3. Vérifie que **toutes les dépendances** de ta session sont `✅ Fusionnée` dans `ROADMAP.md` et que les jalons humains bloquants sont levés. Sinon, arrête-toi et signale-le, sans rien coder.
4. **Ouvre ta passe dans le journal** : sur `main`, passe la ligne de ta session à l'état voulu et ajoute ta ligne dans « Journal des passes » de `ROADMAP.md`, résultat « en cours » (`docs/PROCESSUS.md` §5). Lis d'abord les passes précédentes de ta session : elles disent où en est le travail.
5. Vérifie que ton environnement correspond à celui exigé par la session (`docs/ENVIRONNEMENTS.md`) : variables présentes (sans jamais afficher leur valeur), accès réseau, Docker. S'il manque quelque chose, arrête-toi et dis précisément quoi (nom de variable, domaine réseau).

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

- **Rapport obligatoire** : tout agent (développement, correction, recette) écrit un rapport de fin de session selon `rapports/MODELE.md` et le **pousse** avant de terminer, même si la session est bloquée ou inachevée : `rapports/NN-nom.md` (développement et corrections) ou `rapports/NN-nom.recette.md` (recette). Voir `docs/PROCESSUS.md` §3, §4 et §6.
- **Journal obligatoire** : chaque passe (développement, correction, recette, fusion) est consignée dans le « Journal des passes » de `ROADMAP.md`, **directement sur `main`**, au début et à la fin, avec un récapitulatif d'une ou deux phrases. `ROADMAP.md` doit refléter l'état réel du projet quel que soit l'état des branches et des PR. Une PR de session ne modifie jamais `ROADMAP.md` ni le bloc d'état du `README.md` (`docs/PROCESSUS.md` §5).
- Développement et correction : suis `docs/PROCESSUS.md` §3 et §6. **Ne fusionne jamais.**
- Recette : suis `docs/PROCESSUS.md` §4 (rapport `rapports/NN-nom.recette.md` poussé sur la branche de la PR, verdict en commentaire). **L'agent de recette ne corrige jamais le code** qu'il recette. **S'il valide (`VALIDÉE` ou `VALIDÉE AVEC RÉSERVES`), il fusionne lui-même la PR** sans attendre d'accord supplémentaire (autorisation permanente de l'utilisateur), si la CI est verte et qu'il n'y a pas de conflit, puis met à jour `ROADMAP.md` et le bloc d'état du `README.md` sur `main` (`docs/PROCESSUS.md` §7).
