# Session 16 — Migration entre versions du référentiel

| Champ | Valeur |
| --- | --- |
| Phase | 1 — MVP |
| Dépend de | 15 |
| Environnement | `CLOUD` (Docker requis) |
| Secrets | aucun |
| Branche | `session/16-migration-version` |
| Recette | `sessions/16-migration-version.recette.md` |

## Objectif

Faire passer le plan d'une organisation d'une version du référentiel à une autre en s'appuyant sur les correspondances, sans perdre l'historique : c'est la parade au cadre réglementaire mouvant (ReCyF 2.5 → définitif).

## Entrées

- Variante `recyf-2.5-test` et correspondance `recyf-2.5__recyf-2.5-test` (04), plan (15). Étude module 2, « Règles de conception ».

## Livrables

1. `packages/domaine/migration` : calcul pur d'un **aperçu** de migration : mesures reprises (statut conservé), partielles (statut repris en `en_cours` + drapeau « à revoir »), fusionnées (statut le moins avancé), scindées (statut copié + « à revoir »), nouvelles (`non_commence`), supprimées (listées, archivées).
2. Écran d'aperçu, puis confirmation par un `client_admin` ou `mssp_admin`.
3. Exécution transactionnelle : nouveau plan actif sur la nouvelle version, ancien plan archivé en lecture seule, liens de filiation par mesure, preuves déjà rattachées reportées sur les mesures cibles (si la session 18 est fusionnée ; sinon point d'extension documenté).
4. Journalisation de la migration (qui, quand, de quelle version vers quelle version, nombre de mesures par cas).

## Critères d'acceptation

- [ ] Tests unitaires couvrant chaque cas (renommage, fusion, scission, ajout, suppression, partiel).
- [ ] Test d'intégration 2.5 → 2.5-test sur la PME fictive : chiffres de l'aperçu = résultat effectif.
- [ ] L'ancien plan reste consultable, non modifiable.
- [ ] Une erreur en cours de migration ne laisse aucun état intermédiaire (transaction).

## Démarrage et fin de session

- **Démarrage** : `git checkout main && git pull origin main`, lire les passes précédentes de la session dans le « Journal des passes » de `ROADMAP.md`, puis y ouvrir ta passe sur `main` (ligne de la session à `🔵 En cours`, ligne de journal résultat « en cours » ; `docs/PROCESSUS.md` §5). Ensuite `git checkout -b session/16-migration-version` (ou, pour une correction, `git checkout session/16-migration-version && git pull`).
- **Pendant** : la PR ne modifie ni `ROADMAP.md` ni le bloc d'état du `README.md`.
- **Fin** : écrire le rapport **`rapports/16-migration-version.md`** d'après `rapports/MODELE.md` et le pousser sur la branche, même si la session est bloquée (une correction ajoute une section « Correction n° X »). Puis sur `main` : ligne de la session à `🟡 En recette` (ou `⏸ Bloquée`) avec le numéro de PR, ligne de journal complétée (`docs/PROCESSUS.md` §3). Ne jamais fusionner.
