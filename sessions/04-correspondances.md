# Session 04 — Correspondances entre référentiels

| Champ | Valeur |
| --- | --- |
| Phase | 0 — Contenu préalable |
| Dépend de | 02, 03 |
| Environnement | `CLOUD` |
| Secrets | aucun |
| Branche | `session/04-correspondances` |
| Recette | `sessions/04-correspondances.recette.md` |

## Objectif

Établir la table de correspondance ReCyF v2.5 ↔ parcours ANSSI (aucune table officielle n'existe), et créer la variante de test qui servira à éprouver la migration entre versions (session 16).

## Entrées

- `referentiels/recyf/2.5/`, `referentiels/parcours-anssi/…`, `referentiels/cyberdepart/…`.
- Étude : § « Modèle de données — Correspondance », § « Plan de mesures ReCyF ».

## Livrables

1. `referentiels/correspondances/recyf-2.5__parcours-anssi-<AAAA-MM>.yaml` : chaque lien avec `type` et `justification` d'une phrase.
2. `referentiels/correspondances/cyberdepart-<AAAA-MM>__recyf-2.5.yaml`.
3. `referentiels/fixtures/recyf-2.5-test/` : variante **fictive** clairement marquée (`statut: brouillon`, famille `recyf-test`) qui renomme, fusionne, scinde, ajoute et supprime quelques mesures, et `referentiels/correspondances/recyf-2.5__recyf-2.5-test.yaml` qui couvre chacun de ces cas.
4. `referentiels/correspondances/NOTES.md` : méthode, taux de couverture (mesures ReCyF sans correspondance, et inversement), liens incertains à faire valider (H04).

## Hors périmètre

ISO 27001 et Guide d'hygiène (V1, avec attention à la licence ISO : identifiants de contrôles seulement). Moteur de migration (16).

## Critères d'acceptation

- [ ] Validation au schéma verte (toutes les références résolues).
- [ ] Taux de couverture calculé par un script et reporté dans `NOTES.md`.
- [ ] La variante de test contient au moins : 1 renommage, 1 fusion (2 → 1), 1 scission (1 → 2), 1 ajout, 1 suppression, et la correspondance couvre chacun.
- [ ] Aucune mesure du parcours ANSSI n'est liée sans justification.

## Démarrage et fin de session

- **Démarrage** : `git checkout main && git pull origin main`, lire les passes précédentes de la session dans le « Journal des passes » de `ROADMAP.md`, puis y ouvrir ta passe sur `main` (ligne de la session à `🔵 En cours`, ligne de journal résultat « en cours » ; `docs/PROCESSUS.md` §5). Ensuite `git checkout -b session/04-correspondances` (ou, pour une correction, `git checkout session/04-correspondances && git pull`).
- **Pendant** : la PR ne modifie ni `ROADMAP.md` ni le bloc d'état du `README.md`.
- **Fin** : écrire le rapport **`rapports/04-correspondances.md`** d'après `rapports/MODELE.md` et le pousser sur la branche, même si la session est bloquée (une correction ajoute une section « Correction n° X »). Puis sur `main` : ligne de la session à `🟡 En recette` (ou `⏸ Bloquée`) avec le numéro de PR, ligne de journal complétée (`docs/PROCESSUS.md` §3). Ne jamais fusionner.
