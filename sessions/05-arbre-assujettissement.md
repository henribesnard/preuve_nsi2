# Session 05 — Arbre d'assujettissement

| Champ | Valeur |
| --- | --- |
| Phase | 0 — Contenu préalable |
| Dépend de | 01 |
| Environnement | `CLOUD-WEB` |
| Secrets | aucun |
| Branche | `session/05-arbre-assujettissement` |
| Recette | `sessions/05-arbre-assujettissement.recette.md` |

## Objectif

Décrire en données l'arbre de décision « Suis-je concerné ? » qui conclut EI, EE, non concerné ou « à approfondir », avec les critères cités, pour servir le module 1 (session 14) et la maquette (08).

## Entrées

- Directive (UE) 2022/2555 : art. 2, 3, annexes I et II (EUR-Lex).
- Recommandation 2003/361/CE (seuils PME).
- État de la loi Résilience (texte voté par l'Assemblée le 17/11/2026, CMP non réunie selon l'étude) : vérifier sur `assemblee-nationale.fr` / `senat.fr`.
- Étude : § « Cadre réglementaire », module 1, § « Juridique — consultation juridique ».

## Livrables

1. `referentiels/assujettissement/<AAAA-MM>/arbre.yaml` : questions (secteur et sous-secteur des annexes I et II, type d'entité, effectif, chiffre d'affaires, bilan, appartenance à un groupe, collectivité territoriale, cas particuliers indépendants de la taille), règles et résultats. Chaque règle cite sa base (`directive 2022/2555 art. 3 §1 a)`, etc.) et porte un indicateur `a_confirmer_apres_cmp` quand le texte français peut changer la règle.
2. `referentiels/assujettissement/<AAAA-MM>/cas-tests.yaml` : au moins 25 cas (entrées → résultat attendu + critères cités) couvrant chaque branche, les seuils exacts (49/50 salariés, 10 M€), les groupes, les collectivités, les cas indépendants de la taille.
3. `referentiels/assujettissement/<AAAA-MM>/mentions.yaml` : textes affichés (« Auto-évaluation fondée sur des critères publics. Information, pas un avis juridique. », renvoi vers MesServicesCyber, invitation à consulter un avocat pour les cas « à approfondir »).
4. `referentiels/assujettissement/<AAAA-MM>/preenregistrement.yaml` : liste des données à préparer pour le pré-enregistrement MesServicesCyber (champs connus publiquement, sources citées ; sinon `non vérifié`).
5. `NOTES.md` : sources datées, points dépendant de la CMP, cas limites renvoyés vers « à approfondir ».
6. Un petit évaluateur de référence dans `outils/referentiel/` qui exécute `cas-tests.yaml` contre `arbre.yaml` (il sera réutilisé ou réécrit en session 14), branché sur la CI.

## Hors périmètre

Interface (14). Toute formulation qui conclut de façon autosuffisante (« vous avez l'obligation de… ») : le résultat reste une auto-évaluation.

## Critères d'acceptation

- [ ] Validation au schéma verte ; les 25+ cas passent avec l'évaluateur en CI.
- [ ] 18 secteurs couverts (annexes I et II), chacun sourcé.
- [ ] Les cas groupes, collectivités et seuils limites aboutissent à un résultat explicite ou à « à approfondir ».
- [ ] Chaque règle a une base juridique citée ; les règles dépendantes de la loi française sont marquées.

## Points d'attention

- Risque juridique (loi de 1971) : textes d'aide neutres, pas d'avis personnalisé. En cas de doute, « à approfondir ».

## Démarrage et fin de session

- **Démarrage** : `git checkout main && git pull origin main`, lire les passes précédentes de la session dans le « Journal des passes » de `ROADMAP.md`, puis y ouvrir ta passe sur `main` (ligne de la session à `🔵 En cours`, ligne de journal résultat « en cours » ; `docs/PROCESSUS.md` §5). Ensuite `git checkout -b session/05-arbre-assujettissement` (ou, pour une correction, `git checkout session/05-arbre-assujettissement && git pull`).
- **Pendant** : la PR ne modifie ni `ROADMAP.md` ni le bloc d'état du `README.md`.
- **Fin** : écrire le rapport **`rapports/05-arbre-assujettissement.md`** d'après `rapports/MODELE.md` et le pousser sur la branche, même si la session est bloquée (une correction ajoute une section « Correction n° X »). Puis sur `main` : ligne de la session à `🟡 En recette` (ou `⏸ Bloquée`) avec le numéro de PR, ligne de journal complétée (`docs/PROCESSUS.md` §3). Ne jamais fusionner.
