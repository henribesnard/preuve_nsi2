# Session 12 — Identité Keycloak, MFA et rôles

| Champ | Valeur |
| --- | --- |
| Phase | 1 — MVP |
| Dépend de | 11 |
| Environnement | `CLOUD` (Docker requis) |
| Secrets | aucun (valeurs de dev factices dans `.env.example`) |
| Branche | `session/12-identite-keycloak` |
| Recette | `sessions/12-identite-keycloak.recette.md` |

## Objectif

Authentifier les utilisateurs par Keycloak avec MFA obligatoire, et appliquer les rôles MSSP, client et auditeur dans l'application et dans la base.

## Entrées

- Étude § « Architecture technique — Identité ». `docs/ARCHITECTURE.md`. Tables de la session 11.

## Livrables

1. Royaume `preuve` décrit en code (`infra/keycloak/realm-preuve.json`, importé au démarrage du compose) : client OIDC `preuve-web`, MFA TOTP **obligatoire** pour tous, politique de mot de passe, durée de session.
2. Rôles : `plateforme_admin`, `mssp_admin`, `mssp_analyste`, `client_admin`, `client_contributeur`, `auditeur` (lecture seule). Matrice des droits dans `docs/ROLES.md`.
3. Next.js : connexion / déconnexion via Auth.js (ou bibliothèque OIDC équivalente, ADR si autre), session côté serveur, middleware qui protège toutes les routes sauf `/api/sante` et la page de connexion.
4. Correspondance utilisateur Keycloak → `utilisateur` + `appartenance` ; le contexte `withTenant` est dérivé de la session, jamais d'un paramètre client.
5. Garde d'autorisation réutilisable (`exigerRole(...)`) pour les routes API et les actions serveur ; chaque refus est journalisé.
6. Script de dev `pnpm dev:utilisateurs` qui crée les comptes de démonstration à partir de `donnees-fictives/` (MSSP, deux clients, un auditeur).
7. Fédération Entra ID / Google : **préparée mais désactivée** (documentée pour la V1, variables listées dans `ENVIRONNEMENTS.md` section V1).

## Critères d'acceptation

- [ ] Test Playwright : connexion avec TOTP (secret de test généré par le script) puis accès au tableau de bord ; sans TOTP configuré, Keycloak impose sa configuration.
- [ ] Test : un `client_contributeur` ne peut pas appeler une route `mssp_admin` (403 + entrée d'audit).
- [ ] Test : un `auditeur` ne peut effectuer aucune écriture.
- [ ] Test : modifier un identifiant de tenant dans une requête ne donne accès à rien d'autre (contexte tiré de la session).
- [ ] Le royaume se recrée à l'identique depuis le fichier (compose détruit puis relancé).

## Démarrage et fin de session

- **Démarrage** : sur le poste ou le VPS, `git checkout main && git pull origin main`, puis `git checkout -b session/12-identite-keycloak` (en cloud, vérifier que `main` est à jour avec `git fetch origin main`). Voir `docs/ENVIRONNEMENTS.md` (`POSTE`).
- **Fin** : écrire le rapport **`rapports/12-identite-keycloak.md`** d'après `rapports/MODELE.md` et le pousser sur la branche de la session, même si la session est bloquée ou inachevée (`docs/PROCESSUS.md` §3). Une session de correction ajoute une section « Correction n° X » à ce même fichier.
