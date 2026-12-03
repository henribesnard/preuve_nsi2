# Session 01 — Format du référentiel en données

| Champ | Valeur |
| --- | --- |
| Phase | 0 — Contenu préalable |
| Dépend de | 00b |
| Environnement | `CLOUD` |
| Secrets | aucun |
| Branche | `session/01-format-referentiel` |
| Recette | `sessions/01-format-referentiel.recette.md` |

## Objectif

Définir le format **versionné et validé automatiquement** dans lequel seront saisis les référentiels (ReCyF, parcours ANSSI), leurs correspondances, l'arbre d'assujettissement et les modèles, et fournir l'outil qui valide ces données et les exporte en tableur pour relecture humaine (jalon H04).

## Entrées

- Étude : § « Modèle de données », § « Contenu à préparer », § « Règles de conception ».
- `docs/ARCHITECTURE.md` (arborescence, règles 4 et 5).

## Livrables

1. `referentiels/schema/` : JSON Schema (draft 2020-12) pour :
   - `referentiel.schema.json` : métadonnées d'une version (`id`, `famille` ex. `recyf`, `version` ex. `2.5`, `date_publication`, `source_url`, `statut` brouillon/publié, `mode_texte` = `resume` ou `integral`, `licence` + `licence_verifiee` booléen) ;
   - `objectifs.schema.json` : objectifs (n°, titre, résumé, `applicable` ∈ {EI, EE}, `reference` page/section) contenant des mesures (identifiant stable, intitulé court, résumé, `etiquette` ∈ {EI, EE, EI+EE}, `reference`, `texte_officiel` facultatif interdit si `mode_texte = resume`) ;
   - `correspondances.schema.json` : lien source → cible, `type` ∈ {equivalent, partiel, inclut, inclus_dans}, justification ;
   - `assujettissement.schema.json` : questions, règles, résultats (EI, EE, non concerné, à approfondir), références d'articles ;
   - `modele.schema.json` : métadonnées d'un modèle documentaire et liste de ses variables.
2. Convention d'identifiants stables documentée (ex. `recyf-2.5:obj-03:m-02`) et règle : un identifiant publié ne change jamais.
3. `outils/referentiel/` (TypeScript, Node 22, exécuté par `pnpm`) :
   - `pnpm referentiel:valider` : valide tous les fichiers YAML de `referentiels/` contre les schémas, vérifie l'unicité des identifiants et la résolution de toutes les références de correspondances ; code de sortie non nul en cas d'erreur, message lisible (fichier, chemin, erreur) ;
   - `pnpm referentiel:exporter` : produit un XLSX et des CSV dans `exports/` (ignoré par git) pour relecture par le consultant.
4. Un **exemple minimal** fictif (`referentiels/exemple/`) qui passe la validation, et des fixtures invalides qui doivent échouer (tests).
5. `.gitignore` (au moins `node_modules/`, `exports/`, `sources/`, `.env`), `package.json` racine en espace de travail pnpm.
6. CI GitHub Actions `.github/workflows/donnees.yml` : installe, lance les tests de l'outil et `pnpm referentiel:valider`.
7. `referentiels/README.md` : format, conventions, comment ajouter une version.
8. Si les droits le permettent : création des labels GitHub listés dans `docs/PROCESSUS.md` §8 (sinon, le noter dans la PR).

## Hors périmètre

Le contenu réel du ReCyF (02), du parcours ANSSI (03), des correspondances (04), de l'arbre (05), des modèles (06). Aucun code d'application web.

## Critères d'acceptation

- [ ] `pnpm install && pnpm referentiel:valider` passe sur l'exemple.
- [ ] Les tests de l'outil couvrent au moins : identifiant dupliqué, correspondance vers une mesure inexistante, étiquette invalide, `texte_officiel` présent alors que `mode_texte = resume`, champ obligatoire manquant. Chacun échoue avec un message explicite.
- [ ] `pnpm referentiel:exporter` produit un XLSX lisible (une feuille par objet : objectifs, mesures, correspondances).
- [ ] La CI s'exécute sur la PR et est verte.
- [ ] Le format permet de représenter deux versions d'un même référentiel côte à côte et une correspondance entre elles (démontré dans l'exemple).

## Points d'attention

- Vérifier les versions actuelles des bibliothèques (ex. `ajv`, `yaml`, bibliothèque XLSX) avant de les épingler.
- Le format doit rester lisible et diffable par un humain : YAML, une version par dossier.

## Démarrage et fin de session

- **Démarrage** : `git checkout main && git pull origin main`, lire les passes précédentes de la session dans le « Journal des passes » de `ROADMAP.md`, puis y ouvrir ta passe sur `main` (ligne de la session à `🔵 En cours`, ligne de journal résultat « en cours » ; `docs/PROCESSUS.md` §5). Ensuite `git checkout -b session/01-format-referentiel` (ou, pour une correction, `git checkout session/01-format-referentiel && git pull`).
- **Pendant** : la PR ne modifie ni `ROADMAP.md` ni le bloc d'état du `README.md`.
- **Fin** : écrire le rapport **`rapports/01-format-referentiel.md`** d'après `rapports/MODELE.md` et le pousser sur la branche, même si la session est bloquée (une correction ajoute une section « Correction n° X »). Puis sur `main` : ligne de la session à `🟡 En recette` (ou `⏸ Bloquée`) avec le numéro de PR, ligne de journal complétée (`docs/PROCESSUS.md` §3). Ne jamais fusionner.
