# Recette de la session 00 — Planification des sessions

| Champ | Valeur |
| --- | --- |
| Session recettée | `sessions/00-planification.md` |
| Environnement | `CLOUD` |
| Secrets | aucun |

Tu es l'agent de recette. Tu n'as pas rédigé ce plan. Tu ne modifies aucun fichier de la PR, sauf ton rapport. Tu pousses ton rapport `rapports/00-planification.recette.md` et publies le verdict en commentaire de la PR (`docs/PROCESSUS.md` §4).

## Préparation

```bash
git fetch origin && git checkout <branche-de-la-PR> && git pull
ls sessions/ | sort
```

## Checklist spécifique

| # | Vérification | Bloquant |
| --- | --- | --- |
| 1 | Pour chaque ligne de `ROADMAP.md`, les fichiers `sessions/NN-*.md` et `sessions/NN-*.recette.md` existent ; aucun fichier de session orphelin | oui |
| 2 | Tous les liens relatifs des fichiers `.md` pointent vers des fichiers existants (vérifier par script) | oui |
| 3 | Les dépendances de `ROADMAP.md` sont cohérentes avec l'en-tête de chaque fichier de session, sans cycle | oui |
| 4 | Chaque module MVP de l'étude (§ « Périmètre fonctionnel » colonne MVP = Oui, et § « Intégrations » priorité MVP) est couvert par une session nommée | oui |
| 5 | L'architecture des sessions respecte l'étude : Next.js TS, Postgres RLS, stockage S3 WORM, Keycloak, workers | oui |
| 6 | Lettre ANSSI, entretiens, précommandes, MSSP partenaires, validation consultant, juridique : présents comme jalons humains, absents des prompts d'agent comme tâches à exécuter | oui |
| 7 | Chaque environnement cité existe dans `docs/ENVIRONNEMENTS.md` ; chaque secret cité y est déclaré ; aucune valeur réelle | oui |
| 8 | Le processus impose branche par session, PR, recette par un agent distinct, fusion après `VALIDÉE` uniquement | oui |
| 9 | La règle de mise à jour de l'état (ROADMAP + bloc README) est décrite et applicable sans commit direct sur `main` | oui |
| 10 | Le bloc d'état du README désigne bien la prochaine session lançable (01) | oui |
| 11 | Les sessions sont de taille raisonnable pour une session d'agent (signaler toute session qui paraît trop grosse) | non |

## Essais négatifs

- Choisir trois sessions au hasard et vérifier qu'un agent sans autre contexte saurait quoi faire et comment prouver qu'il a fini.
- Chercher les motifs `KEY=`, `SECRET=`, `TOKEN=`, `PASSWORD=` suivis d'une valeur.

## Démarrage et fin de session

- **Démarrage** : `git checkout main && git pull origin main`, lire les passes précédentes de la session dans le « Journal des passes » de `ROADMAP.md`, puis y ajouter sur `main` ta ligne « Recette n° X », résultat « en cours » (`docs/PROCESSUS.md` §5). Ensuite `git fetch origin && git checkout <branche-de-la-PR> && git pull`.
- **Rapport** : écrire **`rapports/00-planification.recette.md`** d'après `rapports/MODELE.md`, avec les tableaux de `templates/rapport-recette.md` (une nouvelle recette ajoute une section « Recette n° X »). **Pousser ce seul fichier** sur la branche de la PR, puis publier le verdict en commentaire de la PR (`docs/PROCESSUS.md` §4).
- **Validée** (`VALIDÉE` ou `VALIDÉE AVEC RÉSERVES`) : **fusionner la PR toi-même** (squash, CI verte, sans conflit ; `docs/PROCESSUS.md` §7), puis sur `main` : ligne de la session à `✅ Fusionnée`, ligne de journal complétée + ligne « Fusion », sessions débloquées, bloc d'état du `README.md`.
- **Refusée** : sur `main`, ligne de la session à `🔴 À corriger`, ligne de journal complétée avec les défauts bloquants en une phrase.
