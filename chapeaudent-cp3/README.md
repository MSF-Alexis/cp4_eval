# ChapeauDent — démonstrateur statique (CP3)
Démonstrateur pédagogique fictif : aucun rendez-vous réel, aucun compte, aucune donnée transmise.

## Lancement
Ouvrir `index.html` dans un navigateur, ou `python -m http.server 8000` puis http://localhost:8000.

## URL publiée
https://VOTRE-COMPTE.github.io/chapeaudent-cp3/ (à remplacer par l'URL GitHub Pages réelle après publication, ainsi que dans `sitemap.xml`).

## Références
Dossier de conception `ressources-cp2/dossier.pdf` : parcours p.2, typographie p.3, palette p.4, accueil p.5-6, résultats p.7-8, cabinet p.9-10, formulaire p.11-12, confirmation p.13-14.

## Structure et choix
HTML sémantique (header, nav, main, section, article, aside, footer), une seule feuille `assets/css/styles.css`, variables CSS nommées par rôle, mise en page Grid/Flexbox, approche mobile-first (media queries min-width 48rem et 64rem). Aucun JavaScript. Polices système (SansSerifFLF non fournie).

## Écarts autorisés
| Élément | Réf. PDF | Adaptation | Justification | Vérification |
|---|---|---|---|---|
| Jour du rendez-vous | p.9-14 | « mercredi 18 novembre 2026 » | Le 18/11/2026 est un mercredi | Recherche du texte dans les 3 pages (F03) |
| Calendrier | p.9-10 | Mar 17 à Sam 21 | Cohérence des jours | cabinet.html |
| « Auj. / Demain » | p.7-8 | Dates fixes (18, 19, 20 nov.) | Scénario figé | resultats.html |
| Étape | p.11-12 | « Étape 4 sur 5 » | 5 écrans | rendez-vous.html |
| Consentement RGPD, 24 mois | p.11-12 | Panneau d'information sans collecte | Aucune collecte | F08 |
| Précisions médicales | p.11-12 | Motif en lecture seule | Pas de donnée de santé | rendez-vous.html |
| Erreur e-mail | p.11-12 | Exemple sur composants.html | Formulaire en état normal | C02 |
| Confirmation | p.13-14 | « Simulation de confirmation », pas d'e-mail/SMS | Pas de fausse confirmation | confirmation.html |
| Cookies | p.5-6 | Maquette statique sur composants.html | Aucun traceur | C… composants |
| « Partiellement conforme » | p.5-6 | Démarche et limites | Pas d'audit | index.html#accessibilite |
| Textes mobiles | p.3 | ≥ 16 px | Lisibilité | styles.css |
| Typo fluide | p.3 | Titres en clamp(), corps fixe 1rem | Formule du PDF incohérente | styles.css |
| Contrastes | p.4 | Bordures champs #6B7A83 ; texte vert #17744A | #C6CFD4 = 1,58:1 | recette.md |

## Fonctionnement statique et limites
Les résultats sont fixes, les contrôles secondaires sont désactivés. Le formulaire est GET vers `confirmation.html`, sans attribut `name` : le navigateur n'envoie aucune valeur patient (URL sans paramètre). Un vrai formulaire de réservation enverrait les données en POST via HTTPS à un serveur qui valide, journalise et protège ; la validation navigateur n'est pas une sécurité serveur, et il faudrait base légale, consentement, durée de conservation et registre RGPD.

## Confidentialité
Pas de name, pas de champ caché, pas de JS, pas de localStorage/cookies, pas de ressource tierce. L'hébergeur (GitHub Pages) peut journaliser des données techniques.

## Publication et référencement
1. Créer le dépôt sur l'espace GitHub indiqué par le formateur ; 2. `git remote add origin git@github.com:COMPTE/chapeaudent-cp3.git` (SSH) ou HTTPS ; 3. `git push -u origin main` ; 4. Settings → Pages → branche main, dossier racine ; 5. cocher « Enforce HTTPS ». Vérifier l'absence de contenu mixte (aucune URL http dans le code).
Référencement : index = `index, follow` ; 5 autres pages = `noindex, follow` (non bloquées par robots.txt afin que la directive soit lue). Sitemap : accueil uniquement. Un site de projet GitHub Pages est servi dans un sous-répertoire : je ne contrôle pas `/robots.txt` à la racine du domaine, donc aucun robots.txt n'est fourni ; la directive meta est le seul levier disponible.

## Sobriété
Poids sur disque : index 5,4 ko, resultats 5,3 ko, cabinet 4,2 ko, rendez-vous 4,9 ko, confirmation 3,3 ko, composants 5,0 ko, CSS 8,3 ko (hors compression). Requêtes attendues par page : 2 (HTML + CSS) — à confirmer dans l'onglet Réseau (cache désactivé).
Choix : (1) pas d'images ni de polices distantes, photo et plan en blocs CSS ; (2) une seule feuille CSS mutualisée, zéro JavaScript, zéro bibliothèque.

## Provenance et droits
Tout le code est écrit pour l'exercice. Aucune image, police ni logo tiers. Le logo de ChapeauDent est une simple lettre en CSS ; le logo de l'organisme n'est pas repris.

## Suivi des tâches
- [x] Gabarit, CSS, 6 pages, sitemap
- [x] Contrôles statiques (script)
- [ ] Validateurs W3C, Lighthouse x2, captures 393/1280, tests navigateur
- [ ] Publication HTTPS, URL, sitemap final

## Résolution de problème
Problème détecté en vérifiant la palette : #C6CFD4 donne 1,58:1 sur blanc, donc invisible comme bordure de champ. Correction : bordure #6B7A83 (4,43:1), #C6CFD4 réservé au décor. Autre point : `type="email"` accepte `a@b` ; ajout d'un `pattern` exigeant un domaine avec point.

## Veille
| Source | Consultée le | Application |
|---|---|---|
| RGAA, critères et tests — accessibilite.numerique.gouv.fr (FR) | 17/11/2026 | Critère 11.1 : label for/id sur chaque champ ; indication des champs requis |
| MDN, « Client-side form validation » (EN) | 17/11/2026 | `required`, `type=email`, `pattern` pour la validation native ; rappel qu'elle ne remplace pas le serveur |
Méthode : lecture des référentiels officiels avant chaque projet, puis relecture hebdomadaire (15 min) des notes de version MDN et des annonces RGAA (le RGAA 5 est annoncé pour fin 2026).

## English section
This project is a static demo of a dental appointment service. I built five screens with plain HTML and CSS and followed the design file as closely as possible. Because the service is fake, the form does not send or save any data. I checked the colour contrast ratios and kept all body text at 16 px or more. I also made all links and buttons easy to use with a keyboard. The skip link and visible focus help people who do not use a mouse. Finally, I explained each change to the design file in a table, so that the work is easy to review.
