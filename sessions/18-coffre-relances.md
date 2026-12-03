# Session 18 — Coffre de preuves : rattachement, interface et relances

| Champ | Valeur |
| --- | --- |
| Phase | 1 — MVP |
| Dépend de | 15, 17 |
| Environnement | `CLOUD` (Docker requis ; Mailpit pour les courriels) |
| Secrets | aucun |
| Branche | `session/18-coffre-relances` |
| Recette | `sessions/18-coffre-relances.recette.md` |

## Objectif

Rattacher les preuves aux mesures du plan, les consulter, et relancer les responsables avant leur expiration.

## Entrées

- Stockage (17), plan (15). Étude module 3.

## Livrables

1. Table `preuve_mesure` (n-n) avec RLS ; une preuve peut servir plusieurs mesures, y compris après migration (16).
2. Interface : ajout d'une preuve depuis une fiche mesure (fichier, capture collée, lien), rattachement à d'autres mesures, liste des preuves d'une mesure avec validité, vue « preuves expirant bientôt » et « mesures conformes sans preuve ».
3. Job pg-boss quotidien : preuves expirant à J-30 et J-7 et expirées → courriel au responsable de la mesure (SMTP : Mailpit en dev) et notification dans l'application ; idempotent (pas de double envoi).
4. Variables `SMTP_*` déclarées dans `.env.example` (valeurs Mailpit) et dans `ENVIRONNEMENTS.md`.
5. La preuve manuelle avec pièce jointe reste un mode de premier rang (pas de dépendance aux connecteurs).

## Critères d'acceptation

- [ ] Test bout en bout : ajouter un PDF à une mesure, le rattacher à une seconde mesure, le télécharger : empreinte identique.
- [ ] Test : avec une horloge simulée, le job envoie exactement un courriel à J-30, un à J-7, un à l'expiration (vérifié dans Mailpit).
- [ ] Une preuve archivée n'apparaît plus comme valide mais reste consultable dans l'historique.
- [ ] Isolation RLS des rattachements.

## Démarrage et fin de session

- **Démarrage** : `git checkout main && git pull origin main`, lire les passes précédentes de la session dans le « Journal des passes » de `ROADMAP.md`, puis y ouvrir ta passe sur `main` (ligne de la session à `🔵 En cours`, ligne de journal résultat « en cours » ; `docs/PROCESSUS.md` §5). Ensuite `git checkout -b session/18-coffre-relances` (ou, pour une correction, `git checkout session/18-coffre-relances && git pull`).
- **Pendant** : la PR ne modifie ni `ROADMAP.md` ni le bloc d'état du `README.md`.
- **Fin** : écrire le rapport **`rapports/18-coffre-relances.md`** d'après `rapports/MODELE.md` et le pousser sur la branche, même si la session est bloquée (une correction ajoute une section « Correction n° X »). Puis sur `main` : ligne de la session à `🟡 En recette` (ou `⏸ Bloquée`) avec le numéro de PR, ligne de journal complétée (`docs/PROCESSUS.md` §3). Ne jamais fusionner.
