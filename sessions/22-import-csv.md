# Session 22 — Import CSV / XLSX tolérant

| Champ | Valeur |
| --- | --- |
| Phase | 1 — MVP |
| Dépend de | 15, 17, 07 |
| Environnement | `CLOUD` (Docker requis) |
| Secrets | aucun |
| Branche | `session/22-import-csv` |
| Recette | `sessions/22-import-csv.recette.md` |

## Objectif

Importer des actifs (serveurs, applications, comptes à privilèges) et des exports de scanners de vulnérabilités depuis des fichiers CSV ou XLSX imparfaits, et les rattacher aux mesures. Parade au frein « SI hétérogène et CMDB sale ».

## Entrées

- `donnees-fictives/` et son `DEFAUTS.md` (07). Étude entité Actif, § « Intégrations — Import CSV / XLSX générique », scanners en CSV dans le MVP.

## Livrables

1. Table `actif` (type, nom, identifiants externes, criticité, source, attributs JSON limités) et `actif_mesure`, avec RLS.
2. Assistant d'import : dépôt du fichier, détection d'encodage (UTF-8, Windows-1252) et de séparateur, correspondance des colonnes (préréglages « export GLPI », « générique », « scanner »), aperçu avec erreurs par ligne, dédoublonnage, import transactionnel, rapport final téléchargeable.
3. Minimisation RGPD : colonnes de données personnelles non nécessaires ignorées par défaut et signalées.
4. Import scanner : agrégat « vulnérabilités critiques ouvertes » par actif, enregistré comme preuve horodatée (coffre 17) rattachable à une mesure.
5. Le fichier source est conservé dans le coffre comme preuve de l'import.

## Critères d'acceptation

- [ ] Chaque défaut de `DEFAUTS.md` produit le comportement attendu (test par défaut).
- [ ] Réimporter le même fichier ne crée pas de doublon.
- [ ] Un fichier de 5 000 lignes s'importe en moins de 60 s (test de charge simple).
- [ ] Une erreur bloquante annule tout l'import (aucun état partiel).
- [ ] Formules XLSX ou préfixes `=`, `+`, `-`, `@` neutralisés à l'export du rapport (injection CSV).

## Démarrage et fin de session

- **Démarrage** : `git checkout main && git pull origin main`, lire les passes précédentes de la session dans le « Journal des passes » de `ROADMAP.md`, puis y ouvrir ta passe sur `main` (ligne de la session à `🔵 En cours`, ligne de journal résultat « en cours » ; `docs/PROCESSUS.md` §5). Ensuite `git checkout -b session/22-import-csv` (ou, pour une correction, `git checkout session/22-import-csv && git pull`).
- **Pendant** : la PR ne modifie ni `ROADMAP.md` ni le bloc d'état du `README.md`.
- **Fin** : écrire le rapport **`rapports/22-import-csv.md`** d'après `rapports/MODELE.md` et le pousser sur la branche, même si la session est bloquée (une correction ajoute une section « Correction n° X »). Puis sur `main` : ligne de la session à `🟡 En recette` (ou `⏸ Bloquée`) avec le numéro de PR, ligne de journal complétée (`docs/PROCESSUS.md` §3). Ne jamais fusionner.
