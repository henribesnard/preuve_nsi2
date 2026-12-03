# Session 27b — RGPD et réversibilité

| Champ | Valeur |
| --- | --- |
| Phase | 1 — MVP |
| Dépend de | 21, 22 |
| Environnement | `CLOUD` (Docker requis) |
| Secrets | aucun |
| Branche | `session/27b-rgpd-reversibilite` |
| Recette | `sessions/27b-rgpd-reversibilite.recette.md` |

## Objectif

Outiller les obligations RGPD de l'éditeur (sous-traitant, art. 28) et la réversibilité des dossiers promise aux MSSP dans le contrat type de marque blanche.

## Entrées

- Étude § « Juridique — RGPD », § « Contrat type avec les MSSP » (réversibilité). `docs/ARCHITECTURE.md` règles 3 et 6. Tout le code fusionné.

## Livrables

1. Durées de conservation paramétrables par tenant (journaux de connexion, données d'annuaire importées, actifs), avec valeurs par défaut documentées.
2. Job de purge planifié qui supprime les données expirées **sans jamais toucher aux preuves verrouillées** ni au journal d'audit ; chaque purge est journalisée (nombre d'éléments, catégories).
3. Brouillon du registre des traitements de l'éditeur dans `docs/rgpd/`, marqué « à relire par un avocat (H08) ».
4. **Export complet d'une organisation** : archive contenant les données en JSON, les preuves déchiffrées, leurs empreintes, et le journal d'audit de l'organisation ; déclenché par `client_admin` ou `mssp_admin`, journalisé, téléchargement à durée limitée.
5. **Réimport** de cette archive dans un autre tenant MSSP (changement de prestataire) : vérification des empreintes, preuves recréées dans le coffre du nouveau tenant, historique conservé.

## Hors périmètre

Sécurité applicative et CI (27). Effacement à la demande d'une personne (traité par le responsable de traitement, documenté comme procédure manuelle).

## Critères d'acceptation

- [ ] Test : la purge supprime les données expirées et laisse intactes les preuves verrouillées et le journal d'audit.
- [ ] Test : les empreintes des preuves exportées correspondent à celles en base.
- [ ] Test : réimport dans un autre tenant fonctionnel ; l'ancien tenant n'a pas accès au nouveau, et inversement.
- [ ] Test : un `client_contributeur` ou un `auditeur` ne peut pas exporter.
- [ ] Isolation RLS des nouvelles tables (paramètres de conservation).

## Démarrage et fin de session

- **Démarrage** : `git checkout main && git pull origin main`, lire les passes précédentes de la session dans le « Journal des passes » de `ROADMAP.md`, puis y ouvrir ta passe sur `main` (ligne de la session à `🔵 En cours`, ligne de journal résultat « en cours » ; `docs/PROCESSUS.md` §5). Ensuite `git checkout -b session/27b-rgpd-reversibilite` (ou, pour une correction, `git checkout session/27b-rgpd-reversibilite && git pull`).
- **Pendant** : la PR ne modifie ni `ROADMAP.md` ni le bloc d'état du `README.md`.
- **Fin** : écrire le rapport **`rapports/27b-rgpd-reversibilite.md`** d'après `rapports/MODELE.md` et le pousser sur la branche, même si la session est bloquée (une correction ajoute une section « Correction n° X »). Puis sur `main` : ligne de la session à `🟡 En recette` (ou `⏸ Bloquée`) avec le numéro de PR, ligne de journal complétée (`docs/PROCESSUS.md` §3). Ne jamais fusionner.
