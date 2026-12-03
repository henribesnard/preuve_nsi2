# Session 27 — Durcissement sécurité applicative et CI

| Champ | Valeur |
| --- | --- |
| Phase | 1 — MVP |
| Dépend de | 21, 22, 24, 25 |
| Environnement | `CLOUD` (Docker requis) |
| Secrets | aucun |
| Branche | `session/27-durcissement-securite` |
| Recette | `sessions/27-durcissement-securite.recette.md` |

## Objectif

Réduire la surface d'attaque d'un outil qui concentre la cartographie de ses clients (« cible de choix »). Le RGPD et la réversibilité sont traités en session 27b.

## Entrées

- Étude § « Sécurité de l'outil ». Tout le code fusionné.

## Livrables

1. `docs/securite/MODELE-DE-MENACES.md` : actifs, acteurs, scénarios (fuite inter-tenant, vol de preuves, compromission d'un compte MSSP, injection, chaîne d'approvisionnement), parades existantes et manquantes.
2. CI : recherche de secrets (gitleaks), audit des dépendances (`pnpm audit` niveau élevé bloquant), analyse statique (Semgrep, règles TypeScript / Next.js).
3. Application : en-têtes de sécurité (CSP stricte, HSTS, `frame-ancestors`), protection CSRF sur les actions, limitation de débit sur connexion, import et dépôt de preuves, taille de requête bornée.
4. Test transversal d'isolation : pour **chaque** route API, un appel avec un utilisateur d'un autre tenant échoue (test généré à partir de la liste des routes).
5. Corrections des défauts trouvés, chacune avec un test.

## Hors périmètre

Durées de conservation, purge, registre des traitements, export et réimport d'une organisation (27b).

## Critères d'acceptation

- [ ] CI verte avec les trois analyses actives ; aucune alerte élevée non traitée (ou justifiée dans la PR).
- [ ] Test d'isolation transversal vert sur toutes les routes.
- [ ] En-têtes vérifiés par un test.

## Démarrage et fin de session

- **Démarrage** : sur le poste ou le VPS, `git checkout main && git pull origin main`, puis `git checkout -b session/27-durcissement-securite` (en cloud, vérifier que `main` est à jour avec `git fetch origin main`). Voir `docs/ENVIRONNEMENTS.md` (`POSTE`).
- **Fin** : écrire le rapport **`rapports/27-durcissement-securite.md`** d'après `rapports/MODELE.md` et le pousser sur la branche de la session, même si la session est bloquée ou inachevée (`docs/PROCESSUS.md` §3). Une session de correction ajoute une section « Correction n° X » à ce même fichier.
