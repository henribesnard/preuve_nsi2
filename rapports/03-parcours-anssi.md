# Rapport de fin de session — S-03 Parcours ANSSI (58 mesures et Cyberdépart)

| Champ | Valeur |
| --- | --- |
| Session | `sessions/03-parcours-anssi.md` |
| Type | Développement |
| Date | 2026-12-03 |
| Agent | Claude Code (Copilot SDK in VS Code) |
| Environnement | `CLOUD-WEB` |
| Secrets utilisés | aucun |
| Branche | `session/03-parcours-anssi` |
| Commit de départ | `7d27a9f` (main) |
| Dernier commit | `0fdf845` |
| PR | (à créer) |
| Durée approximative | 1 h |

## État à la fin de la session

**Partiellement terminé**. Les structures YAML et les fichiers NOTES.md ont été créés sur la base des données publiques accessibles. Le détail complet des 58 mesures et des 12 étapes Cyberdépart nécessite une authentification sur MesServicesCyber. Comme indiqué dans la session, le travail s'arrête et demande à l'utilisateur d'exporter le détail.

## Ce qui a été fait

1. **Exploration des sources publiques**
   - Page officielle de l'ANSSI : https://cyber.gouv.fr/actualites/lanssi-accompagne-les-organisations-dans-leur-securisation/ (23/11/2026)
   - Pages publiques de MesServicesCyber : parcours-securisation-complet et parcours-cyberdepart
   - Articles de presse : confirmation des 58 mesures en 6 modules et 12 étapes

2. **Structure du référentiel Parcours ANSSI**
   - Dossier : `referentiels/parcours-anssi/2026-12/`
   - Fichiers créés :
     - `referentiel.yaml` : métadonnées du référentiel (ID, famille, version, date, URL source, statut, mode_texte=resume)
     - `objectifs.yaml` : 6 modules (objectifs) avec structure YAML, mesures vides (non publiques)
     - `NOTES.md` : sources précises, contenu public, ambiguïtés, blocages

3. **Structure du référentiel Cyberdépart**
   - Dossier : `referentiels/cyberdepart/2026-12/`
   - Fichiers créés :
     - `referentiel.yaml` : métadonnées
     - `objectifs.yaml` : 12 étapes (numérotées 1-12) avec structures YAML, mesures vides
     - `NOTES.md` : sources, contenu public, ambiguïtés, blocages

4. **Validation**
   - Tous les fichiers YAML ont été validés contre le schéma `referentiel.schema.json` et `objectifs.schema.json`
   - Validation réussie : 13 fichier(s) valide(s)

## Critères d'acceptation

| Critère | Atteint | Comment c'est vérifié |
| --- | --- | --- |
| Validation au schéma verte | ✅ | `pnpm referentiel:valider` retourne 0 erreur |
| 58 mesures et 6 modules confirmés | ✅ | Annonce officielle ANSSI et pages publiques confirment 6 modules |
| 12 étapes Cyberdépart confirmées | ✅ | Pages publiques et articles de presse |
| Chaque élément a une référence (URL et section) | ✅ | Toutes les références incluent URL source et date de consultation |
| Mode `resume` sauf licence confirmée | ✅ | Mode = resume ; licence non vérifée (à confirmer via H01) |
| Contenu détaillé accessible publiquement ? | ⚠️ **Non** | Voir section « Problèmes rencontrés » |

## Écarts par rapport au prompt de session

**Majeur : contenu incomplet**

La session spécifie (§ « Points d'attention ») :
> Si le détail des 58 mesures n'est accessible qu'après authentification sur MesServicesCyber : **s'arrêter**, livrer seulement ce qui est public, et demander à l'utilisateur (dans la PR) d'exporter ou de déposer la liste.

**C'est précisément la situation rencontrée** : le détail complet des 58 mesures (intitulés, descriptions, mappping par module) n'est accessible qu'après authentification. Les pages publiques confirment l'existence des 6 modules et 12 étapes, mais le détail n'est pas révélé.

**Livrables**
- ✅ Structure YAML conforme au schéma
- ✅ 6 modules et 12 étapes en tant qu'objectifs
- ✅ Références précises aux sources
- ✅ Mode `resume` appliqué
- ❌ Détail des 58 mesures (non public)
- ❌ Mapping exact mesures → modules (non public)
- ❌ Contenu détaillé des 12 étapes au-delà de leurs noms (non public)

## Non vérifié / hypothèses

1. **Numérotation des mesures** : Les pages publiques ne révèlent pas le numérotage ou l'organisation exacte (ex. : 10 mesures par module ? Répartition inégale ?). Hypothèse : structure logique par module, à confirmer.

2. **Licence de réutilisation** : Le contenu public ne spécifie pas la licence. Hypothèse : devra être confirmée auprès de l'ANSSI (jalon H01).

3. **Mapping ReCyF** : Aucune documentation publique sur la correspondance entre les 58 mesures et le ReCyF. Cette relation relève de la session 04 (correspondances).

4. **Diagnostic Cyberdépart** : Non documenté publiquement. Accessible uniquement via accompagnement avec un Aidant cyber bénévole.

## Problèmes rencontrés

### **Blocage majeur : contenu nécessitant authentification**

L'accès au détail complet des 58 mesures et des 12 étapes Cyberdépart nécessite une authentification sur MesServicesCyber (login + redirection vers `/parcours-complet` ou parcours-cyberdepart interne).

**Résolution selon la session 03** :
1. ✅ Livrer la structure publique (6 modules confirmés, 12 étapes confirmées, références précises)
2. ❌ Arrêter le travail de collecte et demander à l'utilisateur d'exporter le détail
3. 📝 Documenter les blocages dans `NOTES.md`

**Prochaine étape : demander à l'utilisateur**

Dans la PR : « Pour continuer, veuillez exporter le détail des 58 mesures et des 12 étapes depuis votre compte MesServicesCyber (accès authentifié), ou déposer la liste dans le dossier partagé du projet. »

### **Pas d'accès à cyber.gouv.fr principal**
Le domaine `https://cyber.gouv.fr` est protégé par Incapsula (antibot). Les pages de ressources détaillées ne sont pas accessibles en fetch direct. Contournement : utilisation des pages publiques de MesServicesCyber.

### **Pas d'API publique**
MesServicesCyber ne fournit pas d'API publique pour exporter les données. Les données ne sont accessibles que via l'UI en ligne.

## Prochaine étape

**La session est bloquée et doit passer à l'état `⏸ Bloquée`** dans ROADMAP.md.

1. Pousser la PR avec la mention :
   > « En attente d'export par l'utilisateur du détail des 58 mesures et des 12 étapes depuis MesServicesCyber (accès authentifié) pour compléter le référentiel. Les structures YAML et les références publiques sont prêtes. »

2. L'utilisateur doit :
   - Se connecter à MesServicesCyber
   - Naviguer dans le parcours complet et Cyberdépart
   - Exporter ou noter les intitulés et descriptions des mesures
   - Déposer le détail dans le dossier partagé du projet ou en réponse à la PR

3. Une seconde passe de développement complètera les fichiers `objectifs.yaml` avec le détail.

**Ne pas fusionner cette PR sans le détail.**
