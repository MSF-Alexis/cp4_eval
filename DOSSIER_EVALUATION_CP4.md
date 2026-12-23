# ChapeauDent — Dossier d'appui CP4

Ce dossier fournit les entrées de l'évaluation, pas le code front à produire. Les règles ci-dessous sont des spécifications pédagogiques du prototype ; les établissements, personnes, coordonnées et rendez-vous du mock sont fictifs.

## Continuité du projet

Le sujet CP2 impose trois écrans : recherche/liste, détail cabinet/créneau, formulaire. Son dossier d'appui contient aussi des références à cinq écrans et à un back-office exclu. Pour cette suite CP4, la règle retenue est **trois interfaces principales**, avec confirmation et suivi intégrés en sections ou états complémentaires. Le suivi ne constitue pas un espace secrétariat.

La suite CP3 annoncée dans le fil de travail reprend ce parcours. Ses fichiers générés ne sont pas accessibles dans l'environnement de cette production : le formateur vérifie donc le commit de départ et joint la réalisation CP3 réellement utilisée. Les fichiers initiaux CP3/CP4 restent des références, pas des corrections du parcours final.

| Étape | Acquis à réutiliser                                                | Travail nouveau                                                             |
|-------|--------------------------------------------------------------------|-----------------------------------------------------------------------------|
| CP2   | Maquettes, enchaînement, charte, expérience patient                | Pas de nouvelle campagne de maquettage                                      |
| CP3   | HTML sémantique, CSS, composants visuels, responsive, liens utiles | Transformation en composants Vue sans refonte graphique                     |
| CP4   | Même parcours patient                                              | Événements, réactivité, appels HTTP, validation, états, tests et diagnostic |

La fiche professionnelle n°3 sert ici à préserver le socle statique. La compétence dynamique évaluée est celle de la **fiche n°4**, pages 21–22 du REAC consulté, les deux fiches ne sont pas confondues.

## Éléments de charte

Les valeurs ci-dessous sont reprises du dossier CP2. Conservez les tokens de votre CP3 s'ils mettent en œuvre cette charte ; justifiez les corrections nécessaires à la lisibilité et aux contrastes.

| Token                    | Valeur de référence |
|--------------------------|---------------------|
| `color/primary/500`      | `#0B6E8F`           |
| `color/primary/700`      | `#08526B`           |
| `color/secondary/500`    | `#2E9E7B`           |
| `color/neutral/900`      | `#1A2327`           |
| `color/neutral/600`      | `#4A5760`           |
| `color/neutral/300`      | `#C6CFD4`           |
| `color/neutral/100`      | `#F5F8FA`           |
| `color/neutral/0`        | `#FFFFFF`           |
| `color/feedback/error`   | `#C0392B`           |
| `color/feedback/success` | `#1E8E5A`           |

Typographie : sans-serif lisible issue du CP3, texte courant au moins 16 px selon l'exigence de projet ; préférer 18 px pour les textes longs destinés aux seniors. Réutilisez les variantes de boutons, champs et cartes. Ne supposez pas que toutes les combinaisons de ces couleurs sont accessibles : contrôlez les usages effectivement affichés.

**Vues de recette :** 393 px et 1280 px, comme au CP2, contrôle supplémentaire à 375 px pour conserver la couverture du sujet CP3 initial.

## Entrées et décisions

- **Autorité visuelle :** maquettes validées au CP2 et captures CP3 ; pas d'images de cabinet à rechercher sur Internet.
- **Absence d'asset :** utiliser le visuel déjà intégré au CP3, à défaut, un bloc textuel ou un pictogramme décoratif local avec justification. Le jury ne pénalise pas l'absence d'une photographie qui n'a pas été fournie.
- **Carte :** conserver l'adresse et le plan statique existant, carte externe et géolocalisation non demandées.
- **État local :** sélection conservée dans la mémoire réactive de l'application, le rechargement complet peut la réinitialiser.
- **Noms de routes :** libres. Un affichage conditionnel bien structuré suffit.
- **Notifications :** succès = demande enregistrée, **pas rendez-vous médical confirmé**.
- **Langue :** interface française, dates formatées avec `Intl.DateTimeFormat`, locale `fr-FR`, fuseau `Europe/Paris` ; garder les valeurs ISO dans les échanges et ne pas analyser une date française affichée pour reconstruire l'ISO.

## Installation du mock

Le mock utilise seulement les modules intégrés de Node.js. Aucun `npm install` n'est nécessaire dans son dossier.

```sh
cd assets/mock-api
node server.mjs
```

Adresse par défaut : `http://127.0.0.1:4010`. Le serveur écoute seulement sur la boucle locale. Les origines front autorisées sont `http://localhost:5173`, `http://127.0.0.1:5173`, `http://localhost:4173`, `http://127.0.0.1:4173`. Pour un autre port, arrêter puis relancer :

```sh
node server.mjs --origins=http://localhost:5174
```

Configurez le front par exemple avec `VITE_API_BASE_URL=http://127.0.0.1:4010`. Cette variable n'est pas un secret. Le README du candidat précise son choix et les commandes depuis la racine de son propre dépôt.

La mémoire du mock est partagée entre les onglets et entre les tests visant le même processus. Un redémarrage ou un reset supprime toutes les créations. Ne lancer ni plusieurs tests d'écriture parallèles sur la même instance ni des tests de production avec cette API.

## Données et modèles

Les fixtures sont consultables dans `assets/mock-api/fixtures.json`, elles sont fournies pour le développement et les tests. L'application doit néanmoins les obtenir **par HTTP**, et non les importer directement en guise de service.

| Objet            | Champs indispensables                                                                            |
|------------------|--------------------------------------------------------------------------------------------------|
| Cabinet          | `id`, `name`, `city`, `address`, `pmr`, `practitioners`, `openingHours`                          |
| Créneau          | `id`, `cabinetId`, `startsAt` ISO avec décalage horaire, `durationMinutes`, `motif`, `available` |
| Patient envoyé   | `firstName`, `lastName`, `email`, `phone`                                                        |
| Demande renvoyée | `id`, `cabinetId`, `slotId`, `startsAt`, `motif`, `status`, `createdAt`, `reminders`             |
| Erreur           | `code`, `message`, éventuellement `fieldErrors`                                                  |

Valeurs de `motif` : `bilan`, `detartrage`, `consultation`. Libellés d'interface : « Bilan dentaire », « Détartrage », « Consultation ». Il n'y a pas de saisie libre de symptômes.

Valeurs de `status` : `en_attente`, `confirme`, `annule`. Le statut d'une création est toujours `en_attente`. Les demandes initiales peuvent référencer des créneaux historiques qui ne sont pas proposés à la réservation.

Les créneaux sont fixés au **16–18 novembre 2026**, pour rendre la recette reproductible. N'appliquez pas de filtre automatique fondé sur l'horloge du poste : ces dates constituent un jeu de démonstration, pas un agenda réel à maintenir.

## Endoiubts HTTP

| Méthode et chemin       | Paramètres ou corps                                   | Réponse normale                                |
|-------------------------|-------------------------------------------------------|------------------------------------------------|
| `GET /health`           | Aucun                                                 | `200 {"status":"ok"}`                          |
| `GET /cabinets`         | Aucun ; filtres front possibles                       | `200` et tableau de cabinets                   |
| `GET /creneaux`         | `cabinetId`, `city`, `motif`, `available` facultatifs | `200` et tableau de créneaux                   |
| `GET /rendez-vous`      | `status` facultatif                                   | `200` et tableau des demandes de démonstration |
| `POST /rendez-vous`     | Corps ci-dessous                                      | `201` et objet demande                         |
| `POST /__demo/reset`    | Aucun                                                 | `200` et état de démonstration réinitialisé    |
| `POST /__demo/scenario` | Configuration ci-dessous                              | `200` et configuration active                  |

Les endpoints `__demo` appartiennent au banc de test. Ils ne doivent pas être exposés dans les fonctions patient ni intégrés à une vraie API de production.

### Exemple de lecture

```sh
curl 'http://127.0.0.1:4010/creneaux?city=Lyon&motif=bilan&available=true'
```

Les paramètres sont combinés par ET, ville insensible à la casse et aux accents. Une valeur de ville ou de motif sans résultat renvoie `[]`, pas une erreur. Une valeur invalide de `available` ou de statut renvoie 400. `available` accepte `true` ou `false`, absent, tous les créneaux sont renvoyés. Les résultats sont triés par date ISO.

### Exemple de création

```http
POST /rendez-vous
Content-Type: application/json

{
  "slotId": "s-lyon-01",
  "patient": {
    "firstName": "Camille",
    "lastName": "Test",
    "email": "camille.test@example.test",
    "phone": "+33600000000"
  },
  "privacyAcknowledged": true,
  "reminders": false
}
```

```json
{
  "id": "RDV-DEMO-004",
  "cabinetId": "c-lyon-01",
  "slotId": "s-lyon-01",
  "startsAt": "2026-11-16T09:00:00+01:00",
  "motif": "bilan",
  "status": "en_attente",
  "createdAt": "2026-11-12T12:00:00.000Z",
  "reminders": false
}
```

`createdAt` utilise l'heure réelle d'exécution, la valeur ci-dessus est illustrative. Le mock ne conserve pas les coordonnées du patient et ne les renvoie pas. Seul le récapitulatif non identifiant de la demande est stocké en mémoire. Une nouvelle requête sur ce même créneau renvoie 409.

### Validation du formulaire

| Champ                   | Règle de ce prototype                                                                                                                                                             |
|-------------------------|-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| `firstName`, `lastName` | Chaîne nettoyée des espaces de début/fin, 2 à 80 caractères ; lettres accentuées, apostrophes, espaces et traits d'union acceptés, pas de contrainte « lettres ASCII uniquement » |
| `email`                 | 5 à 254 caractères, forme simple `partie@domaine.extension`, pas d'espaces, aucune vérification de délivrabilité                                                                  |
| `phone`                 | Normaliser espaces, points, parenthèses et tirets, accepter `0` suivi de 9 chiffres ou `+33` suivi de 9 chiffres                                                                  |
| `slotId`                | Identifiant d'un créneau connu ; disponibilité contrôlée lors de la création                                                                                                      |
| `privacyAcknowledged`   | Booléen `true` attestant la lecture de l'information de démonstration, non précoché                                                                                               |
| `reminders`             | Booléen, `false` par défaut ; jamais utilisé pour bloquer une demande                                                                                                             |

L'accusé de lecture est une règle de parcours du prototype, **pas la base légale automatiquement applicable à tout rendez-vous**. Ne recopiez pas une équivalence « toute donnée = consentement obligatoire ». Les bases légales, la qualification des données et les conditions propres aux données de santé doivent être étudiées avant tout déploiement réel. Aucune conservation patient, relance ou finalité marketing n'est mise en œuvre ici.

### Erreurs attendues

| Statut             | Cause                                    | Attendu dans l'interface                                              |
|--------------------|------------------------------------------|-----------------------------------------------------------------------|
| 400                | JSON incorrect ou filtre invalide        | Message contrôlé, pas de plantage                                     |
| 404                | Créneau inconnu ou route inexistante     | Expliquer et permettre un retour au parcours                          |
| 409                | Créneau déjà pris ou scénario de conflit | Pas de faux succès ; nouvelle sélection après rechargement            |
| 413                | Corps trop volumineux                    | Message contrôlé ; pas de coordonnées affichées dans une erreur brute |
| 422                | Champs invalides                         | Erreurs liées aux champs ; valeurs conservées                         |
| 500                | Erreur de service simulée                | Erreur compréhensible, reprise possible, formulaire conservé          |
| Absence de réponse | Serveur arrêté ou problème réseau        | Erreur réseau distincte d'un résultat vide ; reprise possible         |

Vérifiez `response.ok` et/ou `response.status` : un appel `fetch` ne rejette pas sa promesse pour une simple réponse HTTP 4xx ou 5xx.

## Simuler les états difficiles

Le fichier `README.md` du mock donne les commandes compatibles curl et PowerShell. Avant chaque scénario indépendant, réinitialisez le serveur.

```sh
curl -X POST http://127.0.0.1:4010/__demo/reset
curl -X POST http://127.0.0.1:4010/__demo/scenario -H 'Content-Type: application/json' -d '{"delayMs":1200,"failGet":true}'
```

| Option                    | Effet                                                                     |
|---------------------------|---------------------------------------------------------------------------|
| `delayMs: 1200`           | Retarde les réponses métier pour rendre le chargement observable          |
| `emptySlots: true`        | `GET /creneaux` retourne `[]`                                             |
| `emptyAppointments: true` | `GET /rendez-vous` retourne `[]`                                          |
| `failGet: true`           | Les lectures métier retournent 500                                        |
| `failPost: true`          | La création retourne 500 sans enregistrer                                 |
| `conflictNextPost: true`  | La prochaine création valide retourne 409 et rend ce créneau indisponible |

Les options non précisées restent inchangées,  `reset` restaure les valeurs initiales et les trois demandes de départ. Après `failGet`, remettez-le à `false` sans recharger l'application, puis utilisez « Réessayer ». Pour 422, envoyez un formulaire invalide via un appel direct ou interceptez la requête en test : le front doit normalement bloquer sa propre saisie invalide.

Pour un test de réponse mal formée, remplacez ponctuellement la réponse réseau avec le dispositif de mock de vos tests, n'ajoutez pas de solution contournant le contrat dans le code de production. Les interceptions Playwright permettent de tester les réponses d'une API sans dépendre de son état réel.

## Messages et accessibilité

Exemples de textes à adapter : « Chargement des créneaux… », « Aucun créneau ne correspond à votre recherche », « Impossible de charger les données. Réessayez », « Ce créneau vient d'être réservé. Choisissez un autre horaire », « Votre demande a été enregistrée. Elle est en attente de confirmation du cabinet ».

Associez labels, aides et erreurs avec les attributs appropriés, dont `aria-describedby` et `aria-invalid` lorsque nécessaire. Une zone de statut peut annoncer les mises à jour ; après une soumission invalide, choisissez et justifiez le focus sur le premier champ erroné ou sur un récapitulatif d'erreurs lié aux champs. N'empilez pas des alertes agressives pour chaque caractère saisi.

Pour les sélections, privilégiez des contrôles natifs (radios, boutons et sélecteurs) plutôt qu'un calendrier à clavier complexe. Conservez les intitulés explicites et les coordonnées du cabinet visibles. Le confort senior visé au CP2 reste prioritaire.

## Sécurité et confidentialité

Les chaînes provenant de l'utilisateur et de l'API doivent être rendues comme du texte , l'interpolation Vue échappe le contenu, contrairement à l'insertion volontaire de HTML non fiable.

Dans ce prototype :

- Pas de `v-html` ou `innerHTML` pour les champs/API, pas de secret dans les variables front.
- Coordonnées patient uniquement en mémoire pendant la saisie/envoi, pas dans l'URL, les captures publiques, le stockage persistant ou les logs.
- Pas de traceur tiers et pas de bandeau de consentement factice en l'absence de traceurs non essentiels, explicitez le choix par rapport aux maquettes CP2.
- Rappels simulés, option facultative, aucun SMS/e-mail envoyé, aucun consentement marketing inventé.
- Mock local en HTTP, explicitement non destiné à la production,  mentionnez HTTPS pour les échanges de production et les protections serveur à prévoir.
- Expliquez la limite d'un anti-double-clic front : il ne constitue pas une garantie serveur contre tous les doublons ni une protection d'autorisation.

Ne présentez pas CORS, ou une case de formulaire comme une sécurité complète. Si l'API de production utilise une authentification par cookie, la stratégie CSRF devra être définie côté architecture/API, aucun test CSRF artificiel n'est demandé sur ce mock sans authentification.

## Diagnostic obligatoire

Documentez un incident réellement rencontré. À défaut, utilisez **INC-01 — faux succès sur erreur HTTP** : configurez `failPost: true`, reproduisez l'envoi et démontrez que le front ne doit pas afficher la confirmation.

La fiche contient : contexte et commit, étapes minimales, résultat attendu/obtenu, hypothèses, preuves des outils (réseau, débogueur ou tests), cause identifiée, correction, test de non-régression et résultat final. Si votre code gère déjà ce cas, provoquez temporairement le défaut dans une branche locale ou un test mutant, démontrez l'échec du test, rétablissez le code et montrez le test réussi. Ne livrez pas la régression volontaire dans la branche finale.

Un simple texte « j'ai utilisé try/catch » ne démontre pas une démarche structurée.

## Périmètre des tests

La recette fournie contient tous les cas fonctionnels et de sécurité de ce prototype, « complet » signifie ici couvrant les exigences du sujet, pas toutes les situations d'une plateforme médicale. Les tests unitaires doivent porter sur le code écrit, pas seulement sur le mock fourni.

## Conditions de réalisation

Documentation autorisée : sources officielles, notes de cours et code CP3 personnel. L'entraide ne doit pas produire de code commun. Règle proposée : assistance générative désactivée pendant la phase évaluée, le formateur annonce avant l'épreuve toute politique différente et la modalité de traçabilité associée.