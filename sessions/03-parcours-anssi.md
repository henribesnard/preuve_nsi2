# Session 03 — Parcours ANSSI (58 mesures et Cyberdépart) en données

| Champ | Valeur |
| --- | --- |
| Phase | 0 — Contenu préalable |
| Dépend de | 01 |
| Environnement | `CLOUD-WEB` |
| Secrets | aucun |
| Branche | `session/03-parcours-anssi` |
| Recette | `sessions/03-parcours-anssi.recette.md` |

## Objectif

Représenter le parcours d'accompagnement gratuit de l'ANSSI (MesServicesCyber, 23/11/2026) comme un second référentiel versionné : 58 mesures en 6 modules, et les 12 étapes « Cyberdépart ».

## Entrées

- `https://messervices.cyber.gouv.fr/nis2` et pages liées ; ressources publiques de `cyber.gouv.fr`.
- Étude : § « Parcours ANSSI gratuit ».
- Schémas de la session 01.

## Livrables

1. `referentiels/parcours-anssi/<AAAA-MM>/` : `referentiel.yaml` (famille `parcours-anssi`), mesures regroupées par module (le module joue le rôle d'objectif dans le schéma).
2. `referentiels/cyberdepart/<AAAA-MM>/` : les 12 étapes.
3. `NOTES.md` dans chaque dossier : sources exactes (URL, date de consultation), mode texte, ambiguïtés.

## Hors périmètre

Correspondance avec le ReCyF (04). Import de la progression d'un utilisateur MesServicesCyber (V1).

## Critères d'acceptation

- [ ] Validation au schéma verte.
- [ ] 58 mesures et 6 modules, 12 étapes Cyberdépart — ou, si la source publique en montre un autre nombre, le nombre réel avec explication dans `NOTES.md`.
- [ ] Chaque élément a une référence (URL et section).
- [ ] Mode `resume` sauf licence confirmée.

## Points d'attention

- Si le détail des 58 mesures n'est accessible qu'après authentification sur MesServicesCyber : **s'arrêter**, livrer seulement ce qui est public, et demander à l'utilisateur (dans la PR) d'exporter ou de déposer la liste dans le dossier partagé du projet. Ne rien inventer.

## Démarrage et fin de session

- **Démarrage** : `git checkout main && git pull origin main`, lire les passes précédentes de la session dans le « Journal des passes » de `ROADMAP.md`, puis y ouvrir ta passe sur `main` (ligne de la session à `🔵 En cours`, ligne de journal résultat « en cours » ; `docs/PROCESSUS.md` §5). Ensuite `git checkout -b session/03-parcours-anssi` (ou, pour une correction, `git checkout session/03-parcours-anssi && git pull`).
- **Pendant** : la PR ne modifie ni `ROADMAP.md` ni le bloc d'état du `README.md`.
- **Fin** : écrire le rapport **`rapports/03-parcours-anssi.md`** d'après `rapports/MODELE.md` et le pousser sur la branche, même si la session est bloquée (une correction ajoute une section « Correction n° X »). Puis sur `main` : ligne de la session à `🟡 En recette` (ou `⏸ Bloquée`) avec le numéro de PR, ligne de journal complétée (`docs/PROCESSUS.md` §3). Ne jamais fusionner.
