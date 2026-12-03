# Session 27 — Durcissement sécurité, RGPD et réversibilité

| Champ | Valeur |
| --- | --- |
| Phase | 1 — MVP |
| Dépend de | 21, 22, 24, 25 |
| Environnement | `CLOUD` (Docker requis) |
| Secrets | aucun |
| Branche | `session/27-durcissement-securite` |
| Recette | `sessions/27-durcissement-securite.recette.md` |

## Objectif

Réduire la surface d'attaque d'un outil qui concentre la cartographie de ses clients (« cible de choix »), et outiller les obligations RGPD et la réversibilité promises aux MSSP.

## Entrées

- Étude § « Sécurité de l'outil », § « Juridique — RGPD », contrat type MSSP (réversibilité). Tout le code fusionné.

## Livrables

1. `docs/securite/MODELE-DE-MENACES.md` : actifs, acteurs, scénarios (fuite inter-tenant, vol de preuves, compromission d'un compte MSSP, injection, chaîne d'approvisionnement), parades existantes et manquantes.
2. CI : recherche de secrets (gitleaks), audit des dépendances (`pnpm audit` niveau élevé bloquant), analyse statique (Semgrep, règles TypeScript / Next.js).
3. Application : en-têtes de sécurité (CSP stricte, HSTS, `frame-ancestors`), protection CSRF sur les actions, limitation de débit sur connexion, import et dépôt de preuves, taille de requête bornée.
4. Test transversal d'isolation : pour **chaque** route API, un appel avec un utilisateur d'un autre tenant échoue (test généré à partir de la liste des routes).
5. RGPD : durées de conservation paramétrables par tenant (journaux de connexion, données d'annuaire importées), purge planifiée qui respecte le verrou des preuves ; registre des traitements de l'éditeur en brouillon (`docs/rgpd/`), marqué « à relire par un avocat (H08) ».
6. **Réversibilité** : export complet d'une organisation (JSON des données + preuves déchiffrées + empreintes + journal d'audit) en archive, par `client_admin` ou `mssp_admin`, journalisé ; import dans un autre tenant MSSP pour le changement de prestataire.
7. Corrections des défauts trouvés, chacune avec un test.

## Critères d'acceptation

- [ ] CI verte avec les trois analyses actives ; aucune alerte élevée non traitée (ou justifiée dans la PR).
- [ ] Test d'isolation transversal vert sur toutes les routes.
- [ ] Export d'organisation : les empreintes des preuves exportées correspondent à celles en base ; réimport dans un autre tenant fonctionnel.
- [ ] Purge : données expirées supprimées, preuves verrouillées intactes.
- [ ] En-têtes vérifiés par un test.
