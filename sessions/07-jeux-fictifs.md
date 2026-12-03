# Session 07 — Jeux de données fictifs

| Champ | Valeur |
| --- | --- |
| Phase | 0 — Contenu préalable |
| Dépend de | 01 |
| Environnement | `CLOUD` |
| Secrets | aucun |
| Branche | `session/07-jeux-fictifs` |
| Recette | `sessions/07-jeux-fictifs.recette.md` |

## Objectif

Créer des données de démonstration et de test **entièrement fictives**, réutilisées par la maquette (08), les tests (10+), l'import CSV (22), les connecteurs (24, 25) et la démo (28).

## Entrées

- Étude : § « Jeux de données fictifs », § « Intégrations », flux principal.

## Livrables

Dans `donnees-fictives/` :

1. `mssp.yaml` : un MSSP fictif avec charte de marque blanche (nom, couleur, logo SVG simple généré).
2. Deux organisations clientes :
   - `pme-industrielle/` : PME industrielle d'environ 180 salariés, secteur de l'annexe II (fabrication), attendue **EI** ;
   - `communaute-de-communes/` : communauté de communes d'environ 25 000 habitants.
   Chacune avec `organisation.yaml` (SIREN fictif clairement non attribué, à documenter), réponses au questionnaire d'assujettissement, résultat attendu.
3. Inventaires CSV d'actifs (100 à 200 lignes chacun) **volontairement imparfaits** : doublons, colonnes renommées, encodage Windows-1252 pour l'un, séparateur `;`, dates au format français, lignes vides — chaque défaut listé dans `DEFAUTS.md` avec le comportement attendu à l'import.
4. `entra/` : réponses Microsoft Graph **simulées** (forme réelle des endpoints de méthodes d'authentification, rôles d'annuaire, accès conditionnel), sans aucune donnée réelle ; source de la forme documentée.
5. `glpi/` : réponses simulées de l'API GLPI (ordinateurs, logiciels, contrats) et un script de peuplement prévu pour une instance GLPI de test (utilisé en 25).
6. `scanner/` : export CSV fictif de vulnérabilités (format générique Tenable/Qualys/Cyberwatch).
7. `incidents.yaml` (3 incidents, dont un important) et `preuves/` (quelques PDF et PNG factices, marqués « FICTIF »).
8. `donnees-fictives/README.md` : histoire de chaque organisation, à quoi sert chaque fichier.

## Critères d'acceptation

- [ ] Aucun nom de personne ou d'entreprise réel, aucun domaine réel autre que `example.com` / `example.org` / `.test`, aucune adresse IP publique réelle (plages de documentation RFC 5737).
- [ ] Les réponses d'assujettissement sont valides au schéma de la session 05 si elle est fusionnée (sinon, au format de 01, à revalider en 08).
- [ ] Chaque défaut volontaire est documenté avec le résultat attendu.
- [ ] Les réponses Graph et GLPI simulées respectent la forme documentée des API (lien vers la documentation pour chaque endpoint).

## Démarrage et fin de session

- **Démarrage** : `git checkout main && git pull origin main`, lire les passes précédentes de la session dans le « Journal des passes » de `ROADMAP.md`, puis y ouvrir ta passe sur `main` (ligne de la session à `🔵 En cours`, ligne de journal résultat « en cours » ; `docs/PROCESSUS.md` §5). Ensuite `git checkout -b session/07-jeux-fictifs` (ou, pour une correction, `git checkout session/07-jeux-fictifs && git pull`).
- **Pendant** : la PR ne modifie ni `ROADMAP.md` ni le bloc d'état du `README.md`.
- **Fin** : écrire le rapport **`rapports/07-jeux-fictifs.md`** d'après `rapports/MODELE.md` et le pousser sur la branche, même si la session est bloquée (une correction ajoute une section « Correction n° X »). Puis sur `main` : ligne de la session à `🟡 En recette` (ou `⏸ Bloquée`) avec le numéro de PR, ligne de journal complétée (`docs/PROCESSUS.md` §3). Ne jamais fusionner.
