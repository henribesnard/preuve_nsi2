# Session 14 — Module « Suis-je concerné ? »

| Champ | Valeur |
| --- | --- |
| Phase | 1 — MVP |
| Dépend de | 12, 13, 05 |
| Environnement | `CLOUD` (Docker requis) |
| Secrets | aucun |
| Branche | `session/14-assujettissement` |
| Recette | `sessions/14-assujettissement.recette.md` |

## Objectif

Permettre à une organisation de réaliser son auto-évaluation d'assujettissement (EI, EE, non concerné, à approfondir) à partir de l'arbre versionné, d'en garder la trace et de préparer les données de pré-enregistrement MesServicesCyber.

## Entrées

- `referentiels/assujettissement/` (05) chargé par le moteur (13). Étude module 1 et § « Juridique ».

## Livrables

1. `packages/domaine/assujettissement` : évaluateur pur (entrées → résultat + critères cités + version de l'arbre), qui exécute **tous** les `cas-tests.yaml` en test.
2. Questionnaire pas à pas (secteur, sous-secteur, taille, groupe, collectivité, cas particuliers), avec retour arrière et reprise d'un brouillon.
3. Écran de résultat : statut, critères cités avec leur base, mentions obligatoires, renvoi vers MesServicesCyber, invitation à consulter un avocat pour « à approfondir ».
4. Enregistrement sur `organisation` : statut, date, version de l'arbre, réponses ; historique des évaluations successives ; journalisation.
5. Export des données de pré-enregistrement : vue « à copier » champ par champ et CSV.

## Critères d'acceptation

- [ ] Tous les cas de `cas-tests.yaml` passent en test unitaire.
- [ ] Test bout en bout : les deux organisations fictives obtiennent le résultat attendu de `donnees-fictives/`.
- [ ] Les mentions « auto-évaluation, pas un avis juridique » sont visibles sur le résultat et dans l'export.
- [ ] Une réévaluation conserve l'historique (version de l'arbre et date pour chacune).
- [ ] Un `auditeur` voit le résultat mais ne peut pas lancer d'évaluation.

## Démarrage et fin de session

- **Démarrage** : `git checkout main && git pull origin main`, lire les passes précédentes de la session dans le « Journal des passes » de `ROADMAP.md`, puis y ouvrir ta passe sur `main` (ligne de la session à `🔵 En cours`, ligne de journal résultat « en cours » ; `docs/PROCESSUS.md` §5). Ensuite `git checkout -b session/14-assujettissement` (ou, pour une correction, `git checkout session/14-assujettissement && git pull`).
- **Pendant** : la PR ne modifie ni `ROADMAP.md` ni le bloc d'état du `README.md`.
- **Fin** : écrire le rapport **`rapports/14-assujettissement.md`** d'après `rapports/MODELE.md` et le pousser sur la branche, même si la session est bloquée (une correction ajoute une section « Correction n° X »). Puis sur `main` : ligne de la session à `🟡 En recette` (ou `⏸ Bloquée`) avec le numéro de PR, ligne de journal complétée (`docs/PROCESSUS.md` §3). Ne jamais fusionner.
