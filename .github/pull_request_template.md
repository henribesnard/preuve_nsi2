<!-- Titre : [S-NN] Nom de la session -->

## Session

- Fichier de session : `sessions/NN-nom.md`
- Environnement utilisé : `POSTE` / `CLOUD` / `CLOUD-WEB` / `CLOUD-ENTRA` / `CLOUD-DOCKER` / `VPS`
- Secrets utilisés (noms uniquement) : aucun / `...`
- Dépendances fusionnées : NN, NN

## Résumé

<!-- 3 à 6 lignes : ce que la PR apporte. -->

## Critères d'acceptation

<!-- Recopier les critères du fichier de session et cocher ceux vérifiés par l'agent de dev. -->

- [ ] ...

## Comment vérifier

```bash
# Commandes exactes, depuis un clone propre, pour installer, tester et voir le résultat
```

## Non vérifié / hypothèses

<!-- Tout ce qui n'a pas pu être vérifié à la source, ou les choix faits faute d'information. « Aucun » si vide. -->

## Rapport de fin de session

- [ ] `rapports/NN-nom.md` poussé dans cette PR (modèle `rapports/MODELE.md`)

## Mise à jour de l'état (après fusion)

- [ ] `ROADMAP.md` : ligne de la session à `✅ Fusionnée` avec le numéro de PR
- [ ] `ROADMAP.md` : sessions débloquées passées à `⬜ À faire`
- [ ] `README.md` : bloc d'état (phase, dernière session, prochaine session, jalons en attente)

## Suites proposées

<!-- Hors périmètre repéré pendant la session. -->

## Recette

À lancer dans une **nouvelle** session, même environnement :

> Récupère la branche de la PR #X (`git fetch origin && git checkout <branche> && git pull`), lis `CLAUDE.md`, puis exécute la recette décrite dans `sessions/NN-nom.recette.md` en suivant `docs/PROCESSUS.md`. Termine en poussant ton rapport `rapports/NN-nom.recette.md`.

Ne pas fusionner avant un rapport de recette `VALIDÉE` (fichier `rapports/NN-nom.recette.md` et commentaire).
