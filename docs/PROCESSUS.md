# Processus : du prompt de session à la fusion

Chaque session suit le même cycle. Aucune PR n'est fusionnée sans recette `VALIDÉE` par un agent **distinct** de celui qui a développé.

```
 Utilisateur          Agent de dev                Agent de recette (autre session)     Utilisateur
     │  lance session NN    │                                │                               │
     ├─────────────────────►│ branche session/NN-nom         │                               │
     │                      │ PR brouillon (session:en-cours)│                               │
     │                      │ … travail, tests, CI verte …   │                               │
     │                      │ PR prête (session:en-recette)  │                               │
     │  lance recette NN    │                                │                               │
     ├──────────────────────┼───────────────────────────────►│ checklist + rapport en        │
     │                      │                                │ commentaire de PR             │
     │                      │                                ├─ VALIDÉE ────────────────────►│ fusion
     │                      │◄── REFUSÉE (session:a-corriger)┤                               │
     │  lance correction NN │ même branche, commits en plus  │                               │
     │                      │ … puis nouvelle recette …      │                               │
```

## 1. Lancer une session

1. Vérifier dans [`ROADMAP.md`](../ROADMAP.md) que la session est `⬜ À faire`, que ses dépendances sont `✅` et ses jalons `H..` levés.
2. Ouvrir une session Claude Code dans l'**environnement** indiqué en tête du fichier de session (voir [`ENVIRONNEMENTS.md`](ENVIRONNEMENTS.md)). Vérifier que les secrets demandés sont saisis dans cet environnement.
3. Donner ce prompt, et rien d'autre :

   > Lis `CLAUDE.md`, puis exécute la session décrite dans `sessions/NN-nom.md` en suivant `docs/PROCESSUS.md`.

## 2. Pendant la session de développement

- **Branche** : `session/NN-nom` (ex. `session/02-referentiel-recyf`), créée depuis `main` à jour. Si l'environnement impose un autre nom de branche (Claude Code web impose parfois `claude/...`), l'utiliser et préfixer le titre de PR par `[S-NN]`.
- **PR brouillon dès le premier commit** : titre `[S-NN] Nom de la session`, label `session:en-cours`. Elle rend le travail visible à tous.
- **Commits** : petits, en français, au présent (`Ajoute le schéma des mesures`).
- **CI** : à partir de la session 01, la CI doit être verte. À partir de la session 10, elle exécute lint, typage, tests et build.
- Si un **prérequis manque** (secret, accès réseau, jalon humain, dépendance non fusionnée) : s'arrêter, le décrire dans la PR, ne pas contourner avec des données inventées.

## 3. Fin de la session de développement

L'agent de développement :

1. Vérifie lui-même **chaque critère d'acceptation** de son fichier de session et coche ceux qui sont atteints dans la PR.
2. Met à jour, **dans la même PR**, l'état du dépôt **tel qu'il sera après fusion** (§5).
3. Remplit la PR selon [`.github/pull_request_template.md`](../.github/pull_request_template.md) : résumé, critères, commandes de vérification, éléments `non vérifié`, suites proposées.
4. Passe la PR en « prête pour revue », remplace le label par `session:en-recette`.
5. Termine en donnant à l'utilisateur la phrase de lancement de la recette :

   > Lis `CLAUDE.md`, puis exécute la recette décrite dans `sessions/NN-nom.recette.md` sur la PR #X, en suivant `docs/PROCESSUS.md`.

## 4. Recette par un agent distinct

L'agent de recette est lancé dans une **nouvelle session**, jamais celle du développement, dans le **même environnement** que la session recettée (mêmes secrets, pour pouvoir rejouer les tests d'intégration).

Il :

1. Récupère la branche de la PR en lecture (`git fetch origin <branche> && git checkout FETCH_HEAD`).
2. Rejoue **depuis zéro** les commandes d'installation et de test indiquées dans la PR, dans un environnement propre.
3. Déroule la **checklist commune** ci-dessous, puis la **checklist spécifique** de `sessions/NN-nom.recette.md`.
4. Rédige le rapport selon [`templates/rapport-recette.md`](../templates/rapport-recette.md) et le publie **en commentaire de la PR** (`gh api repos/{owner}/{repo}/issues/{n}/comments`).
5. Pose le label `recette:validee` ou `session:a-corriger`.

**Il ne modifie jamais le code recetté**, ne pousse rien sur la branche de la PR et ne fusionne pas. Un défaut trouvé est décrit (étapes de reproduction, attendu, obtenu), pas corrigé.

### Verdicts

| Verdict | Condition | Suite |
| --- | --- | --- |
| `VALIDÉE` | Tous les critères bloquants passent | L'utilisateur fusionne |
| `VALIDÉE AVEC RÉSERVES` | Seuls des défauts mineurs (documentation, confort) ; chacun devient une suite proposée | L'utilisateur décide de fusionner ou non |
| `REFUSÉE` | Au moins un critère bloquant échoue, ou la CI est rouge, ou un secret / une donnée réelle est présent | Session de correction |

### Checklist commune (toutes les recettes)

- [ ] La session recettée avait toutes ses dépendances fusionnées.
- [ ] La PR ne touche que le périmètre de la session.
- [ ] CI verte sur le dernier commit ; les tests ont été rejoués localement par la recette.
- [ ] Aucun test désactivé, ignoré ou supprimé sans justification acceptée.
- [ ] Aucun secret, jeton, mot de passe ou clé (recherche `gitleaks detect` ou, avant la session 27, recherche manuelle des motifs `KEY`, `SECRET`, `TOKEN`, `PASSWORD`, `BEGIN PRIVATE`).
- [ ] Aucune donnée réelle de personne ou d'entreprise ; aucun document tiers de licence non confirmée.
- [ ] Les éléments `non vérifié` sont listés dans la PR.
- [ ] `ROADMAP.md` et le bloc d'état du `README.md` sont mis à jour selon le §5.
- [ ] Aucun texte ne présente l'outil comme un avis juridique, une garantie ou une certification.
- [ ] À partir de la session 11 : toute nouvelle table métier a `tenant_id` et une politique RLS, vérifiées par le test automatique.

## 5. Règle de mise à jour de l'état (à chaque fusion)

Le principe : **une PR de session décrit l'état du dépôt après sa propre fusion.** Ainsi `main` est toujours à jour sans commit supplémentaire, et une PR refusée ne fausse rien.

Dans sa PR, l'agent de développement :

1. Passe sa ligne de `ROADMAP.md` à `✅ Fusionnée` et renseigne la colonne PR (`#X`).
2. Passe à `⬜ À faire` les sessions `⏸ Bloquée` que cette fusion débloque (si leurs jalons humains sont levés).
3. Met à jour le **bloc d'état** du `README.md` (entre `BLOC-ETAT` et `/BLOC-ETAT`) : phase actuelle, dernière session fusionnée, **prochaine session à lancer** (la première `⬜ À faire` dont toutes les dépendances sont `✅`), jalons humains en attente.
4. Si la session lève un jalon humain dont l'utilisateur a confirmé la levée dans la session, passe ce jalon à `✅` (jamais de sa propre initiative).

Les états intermédiaires (`🔵 En cours`, `🟡 En recette`, `🔴 À corriger`) ne sont **pas** écrits sur `main` : ils sont portés par les labels de la PR. Pour voir ce qui est en vol : liste des PR ouvertes filtrée sur `label:session:en-cours`, `session:en-recette`, `session:a-corriger`.

Si deux PR parallèles modifient `ROADMAP.md`, la seconde à fusionner résout le conflit en gardant les deux lignes à jour (conflit purement documentaire).

**Jalons humains** : l'utilisateur met à jour leur état lui-même (commit direct ou en le signalant à la prochaine session).

## 6. Session de correction

Après un verdict `REFUSÉE` :

> Lis `CLAUDE.md`, puis corrige la PR #X de la session `sessions/NN-nom.md` d'après le rapport de recette publié en commentaire, en suivant `docs/PROCESSUS.md`.

La correction se fait **sur la même branche**, par de nouveaux commits (pas de réécriture d'historique). Puis une **nouvelle** recette, par un agent qui n'a ni développé ni corrigé, rejoue la checklist complète.

## 7. Fusion

- Faite par **l'utilisateur** (ou un agent qu'il autorise explicitement pour cette PR), uniquement avec un rapport `VALIDÉE` (ou `VALIDÉE AVEC RÉSERVES` accepté) sur le dernier commit de la PR.
- Fusion par **squash**, titre `[S-NN] Nom de la session (#X)`.
- Recommandé : protection de la branche `main` (PR obligatoire, CI obligatoire).

## 8. Labels GitHub à créer une fois

`session:en-cours`, `session:en-recette`, `session:a-corriger`, `recette:validee`. La session 01 les crée si elle en a le droit, sinon l'utilisateur.

## 9. Ajouter ou découper une session

Copier [`templates/session-dev.md`](../templates/session-dev.md) et [`templates/session-recette.md`](../templates/session-recette.md), choisir un numéro libre (ex. `15b`), ajouter la ligne dans `ROADMAP.md`. Une session trop grosse pour être terminée en une session d'agent est découpée **avant** de commencer.
