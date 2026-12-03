# Session 19 — Registre des incidents

| Champ | Valeur |
| --- | --- |
| Phase | 1 — MVP |
| Dépend de | 12, 06 |
| Environnement | `CLOUD` (Docker requis) |
| Secrets | aucun |
| Branche | `session/19-registre-incidents` |
| Recette | `sessions/19-registre-incidents.recette.md` |

## Objectif

Tenir le registre des incidents, aider à qualifier un incident important, suivre les échéances 24 h / 72 h / 1 mois et préparer les brouillons au format attendu par le CERT-FR. **L'outil n'envoie rien.**

## Entrées

- `modeles/incident/` (06), `donnees-fictives/incidents.yaml` (07). Étude module 5.

## Livrables

1. Table `incident` (dates de détection, de prise de connaissance, de qualification, d'alerte 24 h, de notification 72 h, de rapport final ; réponses de qualification ; statut ; liens vers brouillons) avec RLS.
2. `packages/domaine/incident` : calcul des échéances à partir de la prise de connaissance (UTC stocké, affichage Europe/Paris), qualification d'après `qualification.yaml`, testés (y compris changement d'heure).
3. Interface : registre, fiche incident avec comptes à rebours, questionnaire de qualification, génération des trois brouillons depuis les gabarits, export « à copier » et Markdown/texte, saisie de la date d'envoi réelle par l'utilisateur.
4. Bandeau permanent : « Preuve NIS2 n'envoie aucune notification. Votre entité notifie elle-même le CERT-FR (formulaire, 3218 ou courriel). »
5. Job : alertes courriel avant chaque échéance (H-6 avant 24 h, H-12 avant 72 h, J-5 avant 1 mois — paramétrables).
6. Journalisation de chaque étape.

## Critères d'acceptation

- [ ] Tests des échéances, dont un incident déclaré la veille d'un changement d'heure.
- [ ] Les brouillons générés contiennent les éléments de l'art. 23 §4 renseignés et aucun `{{ }}` résiduel.
- [ ] Aucun appel réseau sortant vers un domaine ANSSI ou CERT-FR dans le code (test ou recherche statique).
- [ ] Alertes reçues dans Mailpit, sans doublon.

## Démarrage et fin de session

- **Démarrage** : `git checkout main && git pull origin main`, lire les passes précédentes de la session dans le « Journal des passes » de `ROADMAP.md`, puis y ouvrir ta passe sur `main` (ligne de la session à `🔵 En cours`, ligne de journal résultat « en cours » ; `docs/PROCESSUS.md` §5). Ensuite `git checkout -b session/19-registre-incidents` (ou, pour une correction, `git checkout session/19-registre-incidents && git pull`).
- **Pendant** : la PR ne modifie ni `ROADMAP.md` ni le bloc d'état du `README.md`.
- **Fin** : écrire le rapport **`rapports/19-registre-incidents.md`** d'après `rapports/MODELE.md` et le pousser sur la branche, même si la session est bloquée (une correction ajoute une section « Correction n° X »). Puis sur `main` : ligne de la session à `🟡 En recette` (ou `⏸ Bloquée`) avec le numéro de PR, ligne de journal complétée (`docs/PROCESSUS.md` §3). Ne jamais fusionner.
