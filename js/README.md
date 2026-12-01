# Plan du code de Fluxe Suivi

Depuis la v2.3.0, le code est rangé en petits fichiers (des « modules »).
Chaque fichier dit en haut ce qu'il fait, et la liste de ce qu'il emprunte aux autres (`import`).

## Qui fait quoi
| Fichier | Rôle |
|---|---|
| `main.js` | **Point de départ** : vérifie la version, lance les copies de secours, affiche l'app |
| `config.js` | Réglages fixes : clé de stockage `muscu-v1` (**ne jamais changer**), numéro de version |
| `donnees.js` | Lit et nettoie les données (téléphone et fichiers importés) |
| `etat.js` | Tes données `S`, l'onglet affiché, le panneau ouvert ; `save()`, messages |
| `outils.js` | Petites fonctions de calcul et de mise en forme |
| `calculs.js` | Calculs sur l'historique : séries précédentes, records, suggestion de charge |
| `catalogue.js` | Exercices, machines, enseignes (On Air et autres) |
| `progression.js` | Ma progression : niveau de chaque muscle (moitié régularité, moitié force), paliers, couleurs (palette B) |
| `mannequin.js` | Tracés du mannequin (face et dos), repris de human-muscle (licence MIT recopiée en tête) |
| `glisser.js`, `annuler.js` | Glisser vers la gauche pour faire apparaître des boutons ; message « … supprimé · Annuler » |
| `recompenses.js` | Semaines d’affilée (lundi → dimanche) et 24 récompenses calculées sur l’historique |
| `muscles.js` | Muscles travaillés par chaque exercice (principaux = 1 série, secondaires = ½), groupe des exercices perso |
| `salle.js` | Ma salle : salle active, machines, notes de réglage |
| `club.js` | Catalogue partagé par club (v3.8) : calculs purs (ce que le club décide, recherche d’un club, nettoyage des données du serveur) |
| `compteur.js`, `compteur-envoi.js` | Compteur anonyme (v3.15) : calculs (semaine, type de téléphone) puis envoi du « +1 » de la semaine, réessayé sans réseau ; `vues/compteur.js` : écran réservé au compte du créateur |
| `jour.js` | Nouveau jour : redessine l'écran quand l'app revient au premier plan un autre jour (le téléphone la réveille sans la recharger) |
| `clubs-connus.js` | Clubs connus d'avance par enseigne : identifiants fixes, jamais renommés ; une liste par enseigne dans `clubs/` (`on-air.js` 137, `basic-fit.js` 903, `fitness-park.js` 379, `orange-bleue.js` 389, `neoness.js` 32, `keepcool.js` 244) |
| `club-reseau.js` | Catalogue partagé : lecture publique des clubs et avis, écriture avec un compte vérifié, copie hors ligne |
| `courbe.js` | Courbe de progression (Stats) : charge max, 1RM estimé, volume ; dessin SVG fait main |
| `nuage.js`, `nuage-config.js`, `nuage-fusion.js`, `nuage-messages.js` | Sauvegarde en ligne (facultative) : compte, envoi et réception des séances, sans réseau compris. Le pont Firebase est dans `../lib/` et n'est chargé que si un compte est utilisé |
| `erreurs.js` | Rapport d'erreurs : journal sur le téléphone, envoi automatique (avec un compte) ou par e-mail |
| `routines.js` | Routines : création depuis l’Historique, brouillon de modification (séries, poids, reps, blocs cardio), démarrage |
| `ecran.js` | Écran fixe : pas de zoom, message « Tourne ton téléphone » à l’horizontale |
| `icones.js` | Vignettes des machines : le dessin si il existe, sinon un pictogramme |
| `dessins.js` | Dessins des machines et des mouvements (v2.7) : ce que le reste de l'appli utilise (`dessin`, `DEFS`) |
| `dessins/` | Depuis v3.21.2 : `pieces.js` (pièces communes, silhouettes), `gabarits.js` (machines types), `registre.js`, puis `machines-disques.js`, `machines-guidees.js`, `poids-libres.js` |
| `rappel.js` | Rappel de sauvegarde |
| `sauvegarde.js` | Fichier de sauvegarde, import, fusion, corbeille |
| `versions.js` | Versions de secours (IndexedDB) |
| `minuteur.js`, `veille.js`, `installation.js` | Minuteur de repos, écran allumé, bouton Installer |
| `rendu.js` | Affiche l'onglet actif |
| `actions.js` | Aiguillage : reçoit la saisie et les boutons, et envoie chaque bouton au bon fichier de `gestes/` |
| `gestes/…` | Ce que fait chaque bouton, rangé par thème : `seance.js` (séance en cours), `fin-seance.js` (terminer, annuler, séances passées), `routines.js`, `repos.js` (chrono), `donnees.js` (sauvegarde, corbeille), `salle.js`, `club.js` (catalogue partagé), `ecrans.js` (filtres, panneaux), `nuage.js` (Sauvegarde en ligne) |
| `vues/…` | Un fichier par écran : séance, historique, stats, guide, panneaux, écran sauvegarde |

Les styles sont dans `../css/app.css`.

## Règles
1. **Une variable appartient à son fichier.** Un autre fichier peut la lire, mais la modifie seulement par sa fonction dédiée (`setS`, `setTab`, `setPk`, `setGm`…). Le vérificateur l'impose.
2. **Nouveau fichier** : l'importer depuis un autre fichier ET l'ajouter à la liste `FICHIERS` de `sw.js` (sinon pas de hors ligne). Les tests le vérifient.
3. **Nouvelle version** : changer le numéro dans `js/config.js`, dans `index.html` (3 endroits) et dans `sw.js` (`VERSION` + 2 liens). Les tests vérifient que tout correspond.
4. **Nouveau bouton** : lui donner un `data-act`, puis écrire son geste dans le bon fichier de `gestes/`. Un test vérifie qu'aucun bouton n'est oublié.
5. Avant de fusionner : `npm test` doit être ✅ (GitHub le fait tout seul).
