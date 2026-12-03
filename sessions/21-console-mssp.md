# Session 21 — Console MSSP et marque blanche

| Champ | Valeur |
| --- | --- |
| Phase | 1 — MVP |
| Dépend de | 18, 19, 20 |
| Environnement | `CLOUD` (Docker requis) |
| Secrets | aucun |
| Branche | `session/21-console-mssp` |
| Recette | `sessions/21-console-mssp.recette.md` |

## Objectif

Donner au MSSP sa console multi-clients : portefeuille, création de clients, modèles partagés, et marque blanche (nom, logo, couleur, PDF). C'est le cœur du canal de distribution.

## Entrées

- Étude module 8, § « Économie et canal MSSP ». Rôles (12), plan (15), coffre (18), incidents (19), rapport (20).

## Livrables

1. Tableau de bord du portefeuille : par client, statut d'assujettissement, avancement, preuves expirant, incidents ouverts et prochaine échéance, dernière activité ; tri et filtres.
2. Création d'une organisation cliente et invitation de ses utilisateurs (création du compte Keycloak + appartenance), changement de contexte client en un clic, sans jamais mélanger les données.
3. Modèles partagés par le MSSP : responsables types, échéances types, textes de commentaire, réutilisables à la création d'un plan ; propriété du MSSP (cf. contrat type de l'étude).
4. Marque blanche MVP : nom commercial, logo (SVG/PNG contrôlé), couleur principale, appliqués à l'interface des clients du MSSP et aux PDF (20). Domaine personnalisé : V1.
5. Mentions contractuelles visibles : pas de « certification ANSSI ».

## Critères d'acceptation

- [ ] Test : deux MSSP fictifs avec chacun deux clients ; aucun ne voit les clients de l'autre (API et interface).
- [ ] Test : un utilisateur client ne voit ni la console ni les autres clients.
- [ ] Les chiffres du portefeuille correspondent à ceux de chaque client (test).
- [ ] Le PDF de direction d'un client du MSSP porte le logo et le nom du MSSP.
- [ ] Un logo SVG contenant du script est refusé ou neutralisé.

## Démarrage et fin de session

- **Démarrage** : `git checkout main && git pull origin main`, lire les passes précédentes de la session dans le « Journal des passes » de `ROADMAP.md`, puis y ouvrir ta passe sur `main` (ligne de la session à `🔵 En cours`, ligne de journal résultat « en cours » ; `docs/PROCESSUS.md` §5). Ensuite `git checkout -b session/21-console-mssp` (ou, pour une correction, `git checkout session/21-console-mssp && git pull`).
- **Pendant** : la PR ne modifie ni `ROADMAP.md` ni le bloc d'état du `README.md`.
- **Fin** : écrire le rapport **`rapports/21-console-mssp.md`** d'après `rapports/MODELE.md` et le pousser sur la branche, même si la session est bloquée (une correction ajoute une section « Correction n° X »). Puis sur `main` : ligne de la session à `🟡 En recette` (ou `⏸ Bloquée`) avec le numéro de PR, ligne de journal complétée (`docs/PROCESSUS.md` §3). Ne jamais fusionner.
