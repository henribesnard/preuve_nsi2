# Session 24 — Connecteur Entra ID (Microsoft Graph)

| Champ | Valeur |
| --- | --- |
| Phase | 1 — MVP |
| Dépend de | 23, H06 (tenant Entra ID de test) |
| Environnement | `CLOUD-ENTRA` |
| Secrets | `ENTRA_TEST_TENANT_ID`, `ENTRA_TEST_CLIENT_ID`, `ENTRA_TEST_CLIENT_SECRET` |
| Branche | `session/24-connecteur-entra` |
| Recette | `sessions/24-connecteur-entra.recette.md` (même environnement, mêmes secrets) |

## Objectif

Collecter automatiquement trois preuves fortes depuis Entra ID : couverture MFA, comptes à privilèges, politiques d'accès conditionnel.

## Entrées

- Cadre des connecteurs (23), réponses simulées `donnees-fictives/entra/` (07). Étude § « Intégrations — Entra ID ».
- Documentation Microsoft Graph à jour (vérifier endpoints, permissions applicatives minimales, consentement administrateur multi-tenant).

## Livrables

1. `packages/connecteurs/entra` : application multi-tenant, parcours de **consentement administrateur** (URL générée, retour, enregistrement du tenant du client), jeton applicatif par tenant client.
2. Collectes (endpoints à confirmer dans la documentation) : état d'enregistrement MFA des utilisateurs, attributions de rôles d'annuaire privilégiés, politiques d'accès conditionnel.
3. **Minimisation** : on stocke des agrégats (taux MFA, nombre d'administrateurs sans MFA) et seulement les comptes à privilèges (identifiant et nom d'affichage), pas l'annuaire complet.
4. Preuves automatiques rattachées aux mesures ReCyF concernées (table de correspondance déclarée, à faire valider en H04).
5. Permissions demandées listées dans `docs/connecteurs/entra.md`, avec justification de chacune (moindre privilège).
6. Tests : unitaires sur les réponses simulées ; **intégration** contre le tenant de test, exécutée si les trois variables sont présentes.

## Critères d'acceptation

- [ ] Au début de la session : présence des trois variables vérifiée (sans afficher leur valeur). Absentes → arrêt et signalement (jalon H06), pas de résultat simulé présenté comme réel.
- [ ] Test d'intégration vert contre le tenant de test : les trois preuves sont produites.
- [ ] Permissions applicatives en lecture seule uniquement.
- [ ] Jeton et secret absents des logs, de la base en clair et des preuves.
- [ ] Gestion propre des cas : consentement révoqué, licence ne donnant pas accès à un rapport, limitation de débit (429) avec attente.

## Démarrage et fin de session

- **Démarrage** : `git checkout main && git pull origin main`, lire les passes précédentes de la session dans le « Journal des passes » de `ROADMAP.md`, puis y ouvrir ta passe sur `main` (ligne de la session à `🔵 En cours`, ligne de journal résultat « en cours » ; `docs/PROCESSUS.md` §5). Ensuite `git checkout -b session/24-connecteur-entra` (ou, pour une correction, `git checkout session/24-connecteur-entra && git pull`).
- **Pendant** : la PR ne modifie ni `ROADMAP.md` ni le bloc d'état du `README.md`.
- **Fin** : écrire le rapport **`rapports/24-connecteur-entra.md`** d'après `rapports/MODELE.md` et le pousser sur la branche, même si la session est bloquée (une correction ajoute une section « Correction n° X »). Puis sur `main` : ligne de la session à `🟡 En recette` (ou `⏸ Bloquée`) avec le numéro de PR, ligne de journal complétée (`docs/PROCESSUS.md` §3). Ne jamais fusionner.
