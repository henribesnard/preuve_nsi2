# Session 17 — Coffre de preuves : stockage WORM chiffré

| Champ | Valeur |
| --- | --- |
| Phase | 1 — MVP |
| Dépend de | 12 |
| Environnement | `CLOUD` (Docker requis) |
| Secrets | aucun (`PREUVES_MASTER_KEY` factice de dev dans `.env.example`) |
| Branche | `session/17-coffre-stockage` |
| Recette | `sessions/17-coffre-stockage.recette.md` |

## Objectif

Stocker les preuves de façon inaltérable et chiffrée par tenant, avec empreinte et horodatage, sans suppression physique possible.

## Entrées

- Étude module 3, entité Preuve, § « Stockage des preuves », règle « Pas de suppression physique ». `docs/ARCHITECTURE.md` règle 3.

## Livrables

1. MinIO configuré par code : bucket avec **versionnement** et **verrou d'objet** (rétention par défaut paramétrable ; mode `GOVERNANCE` en dev, `COMPLIANCE` documenté pour la démo et la production). Vérifier la documentation MinIO actuelle.
2. Chiffrement applicatif : une clé de données par tenant (AES-256-GCM), elle-même chiffrée par `PREUVES_MASTER_KEY` (enveloppe) ; rotation de la clé maître documentée et testée.
3. Table `preuve` (tenant, organisation, type fichier / lien / capture, nom, type MIME, taille, `sha256` du contenu en clair, date de collecte, date de validité, source `manuelle` / `connecteur:<id>`, statut `active` / `archivee`, clé d'objet et version) avec RLS.
4. Service d'**ajout** (limite de taille, liste blanche de types MIME vérifiés par signature de fichier), de **lecture** (déchiffrement + contrôle d'empreinte, refus si différente) et d'**archivage**. Aucune route ni fonction de suppression.
5. Chaque ajout, lecture et archivage journalisé.
6. ADR 0006 « Chiffrement et rétention des preuves » (dont : horodatage qualifié eIDAS reporté en V1).

## Hors périmètre

Rattachement aux mesures, interface, relances (18).

## Critères d'acceptation

- [ ] Test : tentative de suppression de l'objet (API S3 directe avec les identifiants applicatifs) échoue pendant la rétention.
- [ ] Test : l'objet stocké n'est pas lisible en clair (le contenu brut dans MinIO ≠ fichier d'origine).
- [ ] Test : altération de l'objet ou de l'empreinte détectée à la lecture.
- [ ] Test : le tenant B ne peut pas lire une preuve du tenant A (base et clé de données différentes).
- [ ] Test : rotation de la clé maître sans perte d'accès aux preuves existantes.

## Démarrage et fin de session

- **Démarrage** : sur le poste ou le VPS, `git checkout main && git pull origin main`, puis `git checkout -b session/17-coffre-stockage` (en cloud, vérifier que `main` est à jour avec `git fetch origin main`). Voir `docs/ENVIRONNEMENTS.md` (`POSTE`).
- **Fin** : écrire le rapport **`rapports/17-coffre-stockage.md`** d'après `rapports/MODELE.md` et le pousser sur la branche de la session, même si la session est bloquée ou inachevée (`docs/PROCESSUS.md` §3). Une session de correction ajoute une section « Correction n° X » à ce même fichier.
