# Évaluation CP4 — ChapeauDent devient interactive

**Titre préparé :** Développeur web et web mobile — RNCP 37674.  
**Compétence principale :** CP4 — Développer la partie dynamique des interfaces utilisateur web ou web mobile.  
**Appui :** interfaces statiques produites au CP3, maquettes et dossier de conception du CP2.  
**Modalité :** réalisation individuelle, dépôt Git et démonstration.

## Votre mission

Au CP2, vous avez conçu le parcours patient de ChapeauDent. Au CP3, vous l'avez intégré en HTML/CSS. Vous devez maintenant rendre **ces mêmes interfaces** interactives, sans repartir sur un autre site ni sur un tableau de bord sans lien avec votre travail précédent.

Le parcours de référence reste :

**Rechercher des créneaux → consulter le cabinet et choisir un créneau → renseigner le formulaire → envoyer une demande → consulter le résultat et les demandes de démonstration.**

Le client attend un prototype utilisable sur smartphone par une personne peu habituée au numérique. La création effective d'un rendez-vous médical, les rappels et le traitement de données réelles ne font pas partie de la mission.

## Ce que vous devez conserver

- Les trois interfaces du CP3 : recherche/liste, détail cabinet/créneau et formulaire.
- La charte issue du CP2 : couleurs, typographies, espacements et composants réutilisables.
- Le HTML sémantique, les libellés, le focus visible et l'adaptation mobile/desktop.
- Les éléments pratiques et liens utiles déjà intégrés.
- Un lien traçable avec le dépôt CP3 : commit de départ identifié dans le README, puis branche `evaluation/cp4` ou copie avec provenance et historique conservés.

Vous pouvez déplacer le HTML dans des composants Vue et adapter les états manquants. Vous ne devez pas refaire les maquettes ou ajouter un espace secrétariat. La confirmation et le suivi peuvent être des sections de l'écran formulaire : une quatrième page n'est pas exigée.

## Ressources disponibles

- `DOSSIER_EVALUATION_CP4.md` : règles métier, contrat d'API, charte et attentes détaillées.
- `assets/mock-api/` : API locale de démonstration fournie, données entièrement fictives et scénarios d'erreur.
- `modeles/` : trames de recette, de diagnostic et de note sécurité/accessibilité.

Le mock est une ressource technique, **pas une solution front-end**. Vous ne devez pas développer ni modifier son serveur pour réussir. Les captures et exports Figma ne sont pas inclus dans ce kit : utilisez les vôtres ou ceux fournis par le formateur.

## Objectifs mesurables

À la fin de l'épreuve, vous devez pouvoir :

1. Réutiliser les trois interfaces CP3 dans une application Vue 3 sans régression majeure mobile/desktop.
2. Consommer l'API en lecture et en écriture avec un service séparé, et gérer les états chargement, vide, erreur et succès.
3. Enchaîner recherche, sélection et envoi avec un récapitulatif cohérent et des validations accessibles.
4. Fournir des tests unitaires de fonction, de composant et de service, au moins un parcours e2e et des tests de sécurité.
5. Vérifier lint et build
6. Documenter un dysfonctionnement réellement reproduit, son diagnostic, son correctif et son test de non-régression , expliquer une partie du code en anglais.

## Consignes fonctionnelles

### Rechercher et filtrer

Chargez les cabinets et créneaux par des appels HTTP au mock. Les cartes ne doivent plus être une liste de résultats codée en dur dans le template.

- Filtrez au minimum par ville et motif, sans rechargement complet du navigateur.
- Affichez uniquement les créneaux disponibles et un compteur de résultats.
- Prévoyez un état « Aucun créneau disponible » avec une action de réinitialisation des filtres.
- Affichez un chargement perceptible et une erreur compréhensible avec bouton « Réessayer ».

La recherche peut filtrer les données côté client après leur chargement. La distance, la géolocalisation, les notes, la pagination et un calendrier complexe ne sont pas exigés.

### Choisir un créneau

- Affichez les informations du cabinet sélectionné, les dates/heures et l'accessibilité PMR.
- Permettez de sélectionner un créneau au clavier comme à la souris , indiquez la sélection par du texte ou un état sémantique, pas seulement par une couleur.
- Conservez le cabinet et le créneau choisis jusqu'au formulaire, y compris lors d'un retour dans le parcours tant que l'application reste ouverte.
- Empêchez l'accès à une demande sans créneau valide et expliquez comment revenir à la sélection.

### Envoyer une demande

Le formulaire contient au minimum **prénom, nom, e-mail, téléphone**, une information de confidentialité et une option de rappel non précochée. Affichez le cabinet, la date, l'heure et le motif provenant de la sélection.

- Vérifiez les champs obligatoires, les longueurs et les formats définis dans le dossier.
- Associez les erreurs aux champs , déplacez le focus de façon explicite après une tentative invalide.
- Ne transmettez aucune requête de création si la saisie est invalide.
- Envoyez un `POST /rendez-vous` , désactivez l'envoi pendant la requête pour éviter les doubles clics.
- N'annoncez la réussite qu'après réception d'une réponse HTTP 201 exploitable.
- Sur erreur réseau/500, conservez les saisies et rendez possible une nouvelle tentative.
- Sur HTTP 409, expliquez que le créneau n'est plus disponible, rechargez les disponibilités et imposez une nouvelle sélection.
- Sur HTTP 422, affichez les erreurs métier retournées par le service.

Si le CP3 comportait civilité, date de naissance ou précisions de santé, documentez leur retrait dans cette version de démonstration : ces informations ne sont pas nécessaires au contrat d'API. L'accusé de lecture de l'information n'est pas présenté comme un consentement juridique couvrant tous les traitements.

### Consulter les demandes

Ajoutez une section simple « Mes demandes de démonstration », accessible depuis le parcours existant.

- Chargez les demandes par `GET /rendez-vous`.
- Après une création, mettez à jour cette liste et affichez le récapitulatif avec la référence et le statut **En attente**.
- Filtrez par statut : tous, en attente, confirmés, annulés.
- Distinguez une liste vide d'une erreur de chargement.

Ce suivi concerne uniquement la session de démonstration du mock, sans authentification ni données réelles. Aucun changement de statut, compte patient, back-office ou contrôle d'accès de production n'est à développer.

## Contraintes techniques

- Vue 3, Composition API et composants monofichiers avec `<script setup>`.
- Composants à responsabilités séparées , au moins une communication parent/enfant par **props et emits**, réellement utilisée.
- Appels HTTP regroupés dans un service. Pas de `fetch` dispersé dans tous les composants.
- Vérification des statuts HTTP et de la structure minimale des données reçues , JavaScript seul ne remplace pas les contrôles à l'exécution.
- État réactif cohérent , les résultats et compteurs dérivés ne doivent pas devenir des copies désynchronisées.
- Dépendances et versions verrouillées, pas de secret commité. Pas de stockage des coordonnées dans `localStorage`, dans l'URL ou les journaux.
- Interfaces contrôlées à 393 px et 1280 px , contrôle de non-régression à 375 px.

## Accessibilité et sécurité

- Parcours intégralement réalisable au clavier, avec un focus visible et sans piège.
- Champs pourvus de labels , erreurs textuelles liées aux champs et signalées aux technologies d'assistance.
- Messages de chargement, de résultat et de succès perceptibles sans déplacer arbitrairement le focus à chaque mise à jour.
- Cibles de 44 × 44 px comme exigence de confort du projet , ce chiffre ne vaut pas à lui seul conformité RGAA.
- Pas de HTML utilisateur interprété : pas de `v-html` ou d'`innerHTML` sur des données externes.
- Données de test uniquement , pas de dossier médical, de NIR, de coordonnées réelles ni de traceur non essentiel.
- Note expliquant les limites du front : les validations serveur, l'authentification, l'autorisation et les protections adaptées à une API de production restent nécessaires.

Les contrôles manuels sont obligatoires : un score automatisé ne suffit pas à conclure à une conformité complète.

## Tests et preuves

Fournissez au minimum :

- Un fichier de tests de fonction métier : au moins un cas valide et un cas invalide ou limite.
- Un fichier de tests de composant : au moins une interaction et son effet observable, notamment une émission ou une erreur accessible.
- Un fichier de tests du service : succès et échec HTTP, par exemple 409 ou 500 , absence de faux succès.
- Une recette exécutée couvrant les scénarios T01 à T18 du modèle , indiquez les résultats réels, y compris les échecs.
- Des preuves des tests de sécurité S01 à S05, manuels ou automatisés, reliées à la note sécurité.
- Une fiche de diagnostic sur une anomalie réellement reproduite , si aucune n'a été rencontrée, utilisez l'incident fourni dans le dossier et démontrez sa résolution.

## Livrables attendus

| Livrable                             | Contenu vérifiable                                                                                         |
|--------------------------------------|------------------------------------------------------------------------------------------------------------|
| Dépôt Git ou archive                 | Source, lockfile, configuration, tests , pas de `node_modules`                                             |
| `README.md`                          | Prérequis, versions, commandes exactes, URL locale, commit CP3, limites, scénario de démonstration         |
| `docs/RECETTE_CP4.md`                | T01–T18, résultats observés et chemins des preuves                                                         |
| `docs/SECURITE_ACCESSIBILITE_CP4.md` | S01–S05, contrôles clavier/focus, confidentialité, limites front/API                                       |
| `docs/DIAGNOSTIC_CP4.md`             | Reproduction, hypothèses, outils, cause, correction, non-régression                                        |
| Documentation anglaise               | 5–8 phrases de README et deux fonctions/services documentés en anglais                                     |
| `preuves/`                           | Sorties lint, build, tests, captures 393/1280 et contrôle 375                                              |
| Veille courte                        | Deux sources techniques datées, dont une en anglais et une sur la sécurité, avec effet concret sur le code |

Commandes exigées, à rendre réellement opérationnelles dans votre projet :

```sh
npm run dev
npm run lint
npm run build
npm run test:unit
```

Les scripts unitaires doivent s'exécuter une fois puis se terminer, sans mode watch. Et le lancement du mock dans le README.

## Déroulement proposé

| Temps cumulé  | Action                                                                      | Preuve de progression                 |
|---------------|-----------------------------------------------------------------------------|---------------------------------------|
| 0 h 00–0 h 30 | Analyser l'existant, identifier le commit CP3, lancer les outils et le mock | Plan de tâches et requête de contrôle |
| 0 h 30–1 h 30 | Réutiliser les trois écrans dans Vue, définir les types et composants       | Parcours visuel reconnaissable        |
| 1 h 30–3 h 00 | Lire l'API, rechercher, sélectionner et conserver le contexte               | Données réactives et états de lecture |
| 3 h 00–4 h 30 | Valider, envoyer, gérer les erreurs, afficher et filtrer les demandes       | Parcours complet et erreurs gérées    |
| 4 h 30–5 h 30 | Contrôler accessibilité, sécurité et non-régression responsive              | Contrôles manuels et corrections      |
| 5 h 30–7 h 00 | Finaliser tests et diagnostic                                               | Rapports exécutés                     |
| 7 h 00–7 h 45 | Finaliser documentation, anglais et preuves                                 | Dépôt livrable                        |
| 7 h 45–8 h 00 | Démontrer et expliquer les choix                                            | Parcours, erreur, test, correctif     |

Écrivez les tests au fil du développement , la plage dédiée sert à compléter et exécuter la campagne. L'installation lourde des outils et l'apprentissage de Vue ne sont pas compris dans ces 8 h.

## Barème sur 80

| Domaine                                 | Points | Attendus                                                                                           |
|-----------------------------------------|-------:|----------------------------------------------------------------------------------------------------|
| Architecture Vue et continuité CP3      |     20 | Réemploi fidèle 5 , responsabilités et props/emits 8 , réactivité/événements et lint 7             |
| API, parcours et gestion des états      |     20 | Lectures 5 , création et suivi 7 , chargement/vide/erreur/succès 5 , statuts et reprise 3          |
| JavaScript et code défensif             |     15 | Modèles 5 , props/emits/services typés 5 , contrôles à l'exécution et typage/build vérifiés 5      |
| Tests et preuves                        |     16 | Fonction métier 3 , composant 3 , service 3 , tests de sécurité exécutés 3                         |
| Sécurité et accessibilité               |     15 | Rendu sûr 4 , validation/minimisation 3 , clavier/focus/messages 6 , absence de fuite de données 2 |
| Documentation et résolution de problème |     10 | README 2 , anglais 2 , diagnostic et non-régression 4 , veille 2                                   |
| **Total**                               | **80** | **Seuil pédagogique proposé : 60/80**                                                              |
