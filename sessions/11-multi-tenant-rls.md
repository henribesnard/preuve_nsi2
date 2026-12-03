# Session 11 — Multi-tenant RLS et journal d'audit

| Champ | Valeur |
| --- | --- |
| Phase | 1 — MVP |
| Dépend de | 10 |
| Environnement | `CLOUD` (Docker requis) |
| Secrets | aucun |
| Branche | `session/11-multi-tenant-rls` |
| Recette | `sessions/11-multi-tenant-rls.recette.md` |

## Objectif

Garantir l'isolation stricte entre tenants par la sécurité au niveau des lignes de Postgres, et poser le journal d'audit inaltérable, avant toute table métier.

## Entrées

- `docs/ARCHITECTURE.md` règles 1 et 2 ; étude § « Règles de conception », § « Sécurité de l'outil ».

## Livrables

1. Tables `tenant` (type `mssp` ou `direct`), `organisation` (SIREN, secteurs, taille, statut d'assujettissement, date et version des critères), `utilisateur` (identifiant Keycloak, courriel), `appartenance` (utilisateur, tenant, organisation facultative, rôle).
2. Rôles Postgres : propriétaire des migrations ; rôle applicatif **non propriétaire**, sans `BYPASSRLS`.
3. RLS `ENABLE` + `FORCE` sur toute table portant `tenant_id` ; politiques fondées sur `current_setting('app.tenant_id')` ; un MSSP voit ses organisations, une organisation cliente ne voit qu'elle-même (prévoir `app.organisation_id` facultatif).
4. `withTenant(contexte, fn)` dans `packages/db` : transaction + `SET LOCAL`, seule voie d'accès aux données métier.
5. `journal_audit` : ajout seul (`UPDATE`/`DELETE` révoqués et bloqués par déclencheur), chaînage par empreinte SHA-256, fonction `journaliser(action, cible, détails)`, et une commande `pnpm audit:verifier` qui contrôle la chaîne.
6. **Test garde-fou** : énumère toutes les tables du schéma et échoue si une table portant `tenant_id` n'a pas RLS activée et forcée, ou si une table sans `tenant_id` n'est pas dans une liste blanche documentée (référentiels globaux).
7. ADR 0005 « Modèle d'isolation par tenant ».

## Critères d'acceptation

- [ ] Tests : un utilisateur du tenant A ne lit, ne modifie ni n'insère aucune ligne du tenant B (lecture = 0 ligne, écriture = erreur).
- [ ] Sans `app.tenant_id` positionné, une requête métier renvoie 0 ligne ou échoue (jamais tout).
- [ ] `UPDATE` et `DELETE` sur `journal_audit` échouent même pour le rôle applicatif ; `pnpm audit:verifier` détecte une altération simulée par le propriétaire.
- [ ] Le test garde-fou est en CI et échoue si l'on ajoute une table sans RLS (démontré dans un test).

## Démarrage et fin de session

- **Démarrage** : `git checkout main && git pull origin main`, lire les passes précédentes de la session dans le « Journal des passes » de `ROADMAP.md`, puis y ouvrir ta passe sur `main` (ligne de la session à `🔵 En cours`, ligne de journal résultat « en cours » ; `docs/PROCESSUS.md` §5). Ensuite `git checkout -b session/11-multi-tenant-rls` (ou, pour une correction, `git checkout session/11-multi-tenant-rls && git pull`).
- **Pendant** : la PR ne modifie ni `ROADMAP.md` ni le bloc d'état du `README.md`.
- **Fin** : écrire le rapport **`rapports/11-multi-tenant-rls.md`** d'après `rapports/MODELE.md` et le pousser sur la branche, même si la session est bloquée (une correction ajoute une section « Correction n° X »). Puis sur `main` : ligne de la session à `🟡 En recette` (ou `⏸ Bloquée`) avec le numéro de PR, ligne de journal complétée (`docs/PROCESSUS.md` §3). Ne jamais fusionner.
