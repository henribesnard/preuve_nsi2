# Architecture cible et conventions

Résumé des choix de l'étude ([`etude/preuve-nis2-etude.md`](etude/preuve-nis2-etude.md), §« Architecture technique » et « Modèle de données »), précisés pour que toutes les sessions produisent un code cohérent. Toute dérogation passe par un ADR dans `docs/adr/`.

## Couches

| Couche | Choix | Session |
| --- | --- | --- |
| Front et back | Next.js (App Router), TypeScript strict, API REST sous `/api` | 10 |
| Base de données | PostgreSQL 16+, sécurité au niveau des lignes (RLS) par tenant | 11 |
| Accès aux données | Drizzle ORM + migrations SQL versionnées (recommandation ; ADR en session 10) | 10 |
| File de jobs / workers | `pg-boss` sur Postgres (pas de Redis à opérer ; ADR en session 10) | 10, 18, 23 |
| Stockage des preuves | MinIO (S3) en dev et démo : versionnement + verrou d'objet (WORM) ; chiffrement applicatif par tenant | 17 |
| Identité | Keycloak : MFA obligatoire, rôles MSSP / client / auditeur ; Auth.js côté Next.js | 12 |
| Documents | HTML → PDF par Chromium headless (Playwright) dans le worker | 20 |
| Courriel | SMTP : Mailpit en dev, Brevo en démo | 18 |
| Connecteurs | Un module par source, exécuté par le worker, identifiants chiffrés en base | 23-25 |
| Tests | Vitest (unitaires, intégration avec Postgres réel), Playwright (bout en bout) | 10 |
| CI | GitHub Actions : lint, typage, tests, build, recherche de secrets | 01, 10, 27 |

Les versions exactes des bibliothèques sont choisies **à la session 10** d'après leur dernière version stable vérifiée, puis épinglées.

## Arborescence cible

```
referentiels/            Données versionnées (phase 0) : ReCyF, parcours ANSSI, correspondances, assujettissement
  schema/                JSON Schema des fichiers de données
modeles/                 Modèles documentaires (incident, rapport direction, questionnaire fournisseur)
donnees-fictives/        Jeux de démonstration et de test (aucune donnée réelle)
maquette/                Maquette cliquable statique (phase 0)
outils/referentiel/      Validation et export tableur des données
apps/web/                Application Next.js
apps/worker/             Worker pg-boss (relances, PDF, connecteurs)
packages/db/             Schéma Drizzle, migrations, helper withTenant()
packages/domaine/        Règles métier pures (assujettissement, plan, migration, échéances incident)
packages/connecteurs/    Cadre et connecteurs (entra, glpi, …)
infra/                   docker-compose de dev, GLPI de test, déploiement VPS
docs/adr/                Décisions d'architecture
```

## Modèle de données (rappel)

Tenant → Organisations ; Référentiel (version) → Objectifs → Mesures ; Correspondance (mesure ↔ mesure) ; ÉvaluationMesure ; Preuve (n-n avec mesures) ; Actif ; Incident ; Fournisseur (V1) ; Journal d'audit (ajout seul).

## Règles transverses

1. **Isolation par tenant** : chaque table métier a `tenant_id NOT NULL`, RLS activée et forcée (`ENABLE` + `FORCE ROW LEVEL SECURITY`). L'application se connecte avec un rôle **non propriétaire** des tables. Toute requête passe par `withTenant(tenantId, fn)` qui fait `SET LOCAL app.tenant_id`. Un test liste toutes les tables et échoue si une table métier n'a pas de politique RLS. Les tables de référentiel publiées sont globales et en lecture seule pour le rôle applicatif.
2. **Journal d'audit** : table en ajout seul (`UPDATE`/`DELETE` révoqués et bloqués par déclencheur), chaînage par empreinte (`hash = sha256(hash_précédent || contenu)`). Toute action métier y écrit.
3. **Pas de suppression physique des preuves** : archivage uniquement ; verrou d'objet côté stockage.
4. **Référentiels versionnés** : une version publiée est immuable ; une organisation est évaluée sur une version précise ; la migration passe par les correspondances et conserve l'historique.
5. **Mise à jour du référentiel sans redéploiement** : import d'un paquet de données validé par le schéma.
6. **Minimisation RGPD** : les imports d'annuaire ne conservent que ce qui sert la preuve (agrégats, comptes à privilèges).
7. **Auto-évaluation** : tout résultat d'assujettissement ou de conformité affiche la mention « Auto-évaluation fondée sur des critères publics. Information, pas un avis juridique. » et renvoie vers MesServicesCyber.
8. **Aucun envoi à l'ANSSI** : l'outil prépare des brouillons et des exports ; le client notifie lui-même.

## Conventions de code

- Concepts métier nommés en **français sans accents** dans le code (`organisation`, `preuve`, `mesure`, `evaluationMesure`), termes techniques en anglais usuel (`handler`, `repository`).
- Textes d'interface en français, centralisés pour permettre la marque blanche.
- Règles métier dans `packages/domaine`, sans dépendance à Next.js ni à la base, testées unitairement.
- Dates stockées en UTC (`timestamptz`), affichées en Europe/Paris.
- Identifiants : UUID v7.
- Toute nouvelle variable d'environnement : ajoutée à `.env.example` et à [`ENVIRONNEMENTS.md`](ENVIRONNEMENTS.md).
