# Preuve NIS2

SaaS de préparation à la conformité NIS2 (loi Résilience) et au référentiel **ReCyF** de l'ANSSI, distribué en priorité par les **MSSP** en marque blanche : auto-évaluation d'assujettissement, plan de mesures ReCyF versionné, coffre de preuves inaltérable, registre d'incidents, rapport pour la direction, console multi-clients.

L'étude de référence est dans [`docs/etude/preuve-nis2-etude.md`](docs/etude/preuve-nis2-etude.md).

---

## Où en est le projet ?

<!-- BLOC-ETAT : mis à jour sur main par l'agent de recette à chaque fusion (voir docs/PROCESSUS.md §5) -->
| | |
| --- | --- |
| **Phase actuelle** | Phase 0 — Contenu préalable et validation |
| **Dernière session fusionnée** | 00c — ROADMAP journal commun et fusion par la recette |
| **Prochaine session à lancer** | Aucune avant la fusion de la PR #3 ([01 — Format du référentiel en données](sessions/01-format-referentiel.md), recette VALIDÉE) ; ensuite 02, 03, 05, 06, 07 en parallèle |
| **Jalons humains en attente** | H01 lettre ANSSI, H02 entretiens, H03 MSSP partenaires (voir [ROADMAP](ROADMAP.md#jalons-humains)) |
<!-- /BLOC-ETAT -->

Le tableau complet des sessions, leur état **réel** (y compris en cours, en recette, à corriger) et le **journal de chaque passe** de chaque agent sont dans **[ROADMAP.md](ROADMAP.md)**, tenu à jour sur `main` au fil de l'eau.

---

## Comment travailler sur ce dépôt

1. Lire [`CLAUDE.md`](CLAUDE.md) (règles pour tout agent) et [`docs/PROCESSUS.md`](docs/PROCESSUS.md) (cycle d'une session).
2. Prendre la **prochaine session** indiquée ci-dessus, ou toute session `À faire` de [ROADMAP.md](ROADMAP.md) dont les dépendances sont fusionnées.
3. Ouvrir une session d'agent dans l'**environnement** indiqué en tête du prompt (voir [`docs/ENVIRONNEMENTS.md`](docs/ENVIRONNEMENTS.md)) et lui donner :

   > Synchronise le dépôt (`git checkout main && git pull origin main`), lis `CLAUDE.md`, puis exécute la session décrite dans `sessions/NN-nom.md` en suivant `docs/PROCESSUS.md`. Consigne ta passe dans le journal de `ROADMAP.md` sur `main` au début et à la fin, et pousse ton rapport `rapports/NN-nom.md`.

   Sur le poste, voir l'environnement `POSTE` de [`docs/ENVIRONNEMENTS.md`](docs/ENVIRONNEMENTS.md).

4. Quand la PR est ouverte, lancer **un autre agent**, dans une nouvelle session, avec :

   > Récupère la branche de la PR #X (`git fetch origin && git checkout <branche> && git pull`), lis `CLAUDE.md`, puis exécute la recette décrite dans `sessions/NN-nom.recette.md` en suivant `docs/PROCESSUS.md`. Consigne ta passe dans le journal de `ROADMAP.md` sur `main`, pousse ton rapport `rapports/NN-nom.recette.md`, et fusionne la PR si tu la valides.

5. L'agent de recette **fusionne lui-même** si sa recette est validée ; sinon, lancer une passe de correction (`docs/PROCESSUS.md` §6), puis une nouvelle recette.
6. Ce qui s'est passé dans chaque session se lit dans ses rapports, dans [`rapports/`](rapports/README.md).

## Plan du dépôt

| Chemin | Contenu |
| --- | --- |
| [`ROADMAP.md`](ROADMAP.md) | Tableau d'état des sessions, dépendances, jalons humains |
| [`CLAUDE.md`](CLAUDE.md) | Règles communes à tous les agents |
| [`docs/PROCESSUS.md`](docs/PROCESSUS.md) | Branche, PR, recette par un agent distinct, fusion, mise à jour de l'état |
| [`docs/ENVIRONNEMENTS.md`](docs/ENVIRONNEMENTS.md) | Environnements d'exécution (poste, cloud, VPS) et noms des secrets |
| [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md) | Architecture cible et conventions de code |
| [`docs/JALONS-HUMAINS.md`](docs/JALONS-HUMAINS.md) | Tâches réservées à l'utilisateur (ANSSI, entretiens, précommandes, juridique) |
| [`sessions/`](sessions/) | Un prompt de développement (`NN-nom.md`) et un prompt de recette (`NN-nom.recette.md`) par session |
| [`rapports/`](rapports/README.md) | Rapports de fin de session poussés par chaque agent (développement, correction, recette) |
| [`templates/`](templates/) | Modèles de session, de recette et de rapport de recette |
| [`.github/pull_request_template.md`](.github/pull_request_template.md) | Modèle de PR de session |
| `docs/etude/` | Étude avant développement (source des exigences) |

## Principes non négociables

- **Une session = une branche = une PR**, recettée par **un autre agent** avant toute fusion.
- **Chaque agent consigne chaque passe** dans le journal de `ROADMAP.md` sur `main`, et pousse un rapport détaillé dans `rapports/`.
- **L'agent de recette fusionne** la PR qu'il valide.
- **Aucun secret dans le dépôt** : seuls les noms de variables apparaissent (`.env.example`, prompts).
- **Le dépôt est public** : aucune donnée client, aucun document dont la licence n'est pas confirmée (texte intégral du ReCyF tant que le jalon H01 n'est pas levé).
- L'outil fait de l'**auto-évaluation**, jamais un avis juridique ni une « certification ».
- Les tâches humaines (ANSSI, entretiens, précommandes, contrats) ne sont **jamais** déléguées à un agent.
