# Session 28 — Parcours bout en bout et version MVP

| Champ | Valeur |
| --- | --- |
| Phase | 1 — MVP |
| Dépend de | 26, 27, 27b, H04 (contenu validé par le consultant) |
| Environnement | `CLOUD` pour les tests et la documentation, puis `VPS` pour le déploiement de la version |
| Secrets | aucun en `CLOUD` ; ceux de la session 26 sur le VPS |
| Branche | `session/28-mvp-bout-en-bout` |
| Recette | `sessions/28-mvp-bout-en-bout.recette.md` |

## Objectif

Prouver que le MVP tient le flux principal de l'étude de bout en bout, documenter son usage, et livrer la version `0.1.0` sur le VPS de démonstration.

## Entrées

- Étude § « Flux principal », § « Plan de développement — porte MVP ». Tout le code fusionné. Corrections du consultant (H04) déjà intégrées dans `referentiels/` (sinon : arrêt).

## Livrables

1. Test Playwright bout en bout sur les données fictives : un MSSP crée deux clients → import CSV et connecteurs (`demo`, plus Entra ID et GLPI si les environnements sont disponibles) → assujettissement → plan EI ou EE → preuves manuelles et automatiques → incident avec brouillons → rapport PDF en marque blanche → tableau de bord du portefeuille.
2. `pnpm demo:initialiser` : jeu de démonstration complet et reproductible.
3. Documentation utilisateur dans `docs/guide/` : guide MSSP, guide client, limites connues, mentions (auto-évaluation, aucune notification envoyée, pas de certification).
4. `CHANGELOG.md` et note de version `0.1.0` (fonctionnalités, limites, éléments `non vérifié` restants).
5. Sur le VPS : déploiement de la version avec `infra/vps/deployer.sh`, démo initialisée, vérification du parcours en ligne.
6. Mise à jour de `ROADMAP.md` : phase 1 terminée, prochaine étape = porte H09, ébauche de la liste des sessions V1 (non détaillées).

## Critères d'acceptation

- [ ] Le test bout en bout passe en CI et sur l'instance du VPS.
- [ ] `pnpm demo:initialiser` sur une base vide produit la démo en moins de 5 minutes.
- [ ] Les guides permettent à une personne extérieure de réaliser le parcours sans aide (vérifié par la recette).
- [ ] Le tag `v0.1.0` est **proposé** dans la PR (créé par l'utilisateur à la fusion).

## Démarrage et fin de session

- **Démarrage** : `git checkout main && git pull origin main`, lire les passes précédentes de la session dans le « Journal des passes » de `ROADMAP.md`, puis y ouvrir ta passe sur `main` (ligne de la session à `🔵 En cours`, ligne de journal résultat « en cours » ; `docs/PROCESSUS.md` §5). Ensuite `git checkout -b session/28-mvp-bout-en-bout` (ou, pour une correction, `git checkout session/28-mvp-bout-en-bout && git pull`).
- **Pendant** : la PR ne modifie ni `ROADMAP.md` ni le bloc d'état du `README.md`.
- **Fin** : écrire le rapport **`rapports/28-mvp-bout-en-bout.md`** d'après `rapports/MODELE.md` et le pousser sur la branche, même si la session est bloquée (une correction ajoute une section « Correction n° X »). Puis sur `main` : ligne de la session à `🟡 En recette` (ou `⏸ Bloquée`) avec le numéro de PR, ligne de journal complétée (`docs/PROCESSUS.md` §3). Ne jamais fusionner.
