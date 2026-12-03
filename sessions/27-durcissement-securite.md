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

- **Démarrage** : `git checkout main && git pull origin main`, lire les passes précédentes de la session dans le « Journal des passes » de `ROADMAP.md`, puis y ouvrir ta passe sur `main` (ligne de la session à `🔵 En cours`, ligne de journal résultat « en cours » ; `docs/PROCESSUS.md` §5). Ensuite `git checkout -b session/27-durcissement-securite` (ou, pour une correction, `git checkout session/27-durcissement-securite && git pull`).
- **Pendant** : la PR ne modifie ni `ROADMAP.md` ni le bloc d'état du `README.md`.
- **Fin** : écrire le rapport **`rapports/27-durcissement-securite.md`** d'après `rapports/MODELE.md` et le pousser sur la branche, même si la session est bloquée (une correction ajoute une section « Correction n° X »). Puis sur `main` : ligne de la session à `🟡 En recette` (ou `⏸ Bloquée`) avec le numéro de PR, ligne de journal complétée (`docs/PROCESSUS.md` §3). Ne jamais fusionner.
