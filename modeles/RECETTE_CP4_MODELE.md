# Recette CP4 — À compléter

**Candidat :** à renseigner.  
**Date, commit et versions :** à renseigner.  
**Navigateur et système :** à renseigner.  
**URL du front et du mock :** à renseigner.

Statuts autorisés : **À exécuter**, **Réussi**, **Échoué**, **Bloqué**. Indiquer le résultat réellement observé, pas simplement recopier l'attendu. Associer chaque preuve à un chemin de fichier ou à une trace reproductible. Effectuer un reset avant chaque scénario indépendant ; les cas d'écriture consécutifs dans un même scénario partagent leur état.

## Cas fonctionnels

| ID | Précondition et action | Attendu | Statut initial |
|---|---|---|---|
| T01 | Reset, ouvrir la recherche et attendre les réponses | Cabinets/créneaux issus de HTTP, compteur exact, aucune erreur console critique | À exécuter |
| T02 | Filtrer ville Lyon et motif bilan, puis réinitialiser | Résultats combinés corrects, créneaux indisponibles exclus, retour aux résultats initiaux | À exécuter |
| T03 | Activer `delayMs:1200`, relancer une lecture | Chargement visible et perceptible, sans liste vide trompeuse | À exécuter |
| T04 | Activer `emptySlots:true`, rechercher | État vide explicite et action de réinitialisation des filtres | À exécuter |
| T05 | Activer `failGet:true`, charger ; passer à false et réessayer | Erreur distincte du vide, reprise réussie sans rechargement complet | À exécuter |
| T06 | Choisir un cabinet/créneau puis avancer et revenir | Bon contexte conservé, sélection perceptible au clavier et à l'écran | À exécuter |
| T07 | Aller au formulaire sans créneau valide | Envoi impossible, explication et retour possible à la sélection | À exécuter |
| T08 | Soumettre champs vides puis e-mail/téléphone invalides | Aucune création réseau, erreurs liées aux champs, focus sur première erreur ou résumé | À exécuter |
| T09 | Reset, sélectionner, envoyer des données fictives valides | POST, réponse 201, référence, statut en attente et ajout au suivi | À exécuter |
| T10 | Activer le délai, double-cliquer sur envoyer | Une seule requête de création issue de l'interaction ; bouton désactivé pendant l'attente | À exécuter |
| T11 | Activer `failPost:true`, envoyer ; désactiver et réessayer | Pas de confirmation sur 500, champs conservés, reprise possible | À exécuter |
| T12 | Activer `conflictNextPost:true` puis envoyer | 409 expliqué, relecture des créneaux, ancien choix invalidé, nouvelle sélection demandée | À exécuter |
| T13 | Réponse 422 et réponse JSON mal formée simulées séparément par les tests | Erreurs de champ/contrat contrôlées ; pas d'exception non gérée ni de faux succès | À exécuter |
| T14 | Filtrer les statuts, puis activer `emptyAppointments:true` | Listes correctes par statut ; état vide du suivi distinct d'une erreur | À exécuter |
| T15 | Traverser tout le parcours au clavier, y compris erreur et succès | Focus visible et ordre logique, pas de piège, messages perceptibles et labels liés | À exécuter |
| T16 | Vérifier à 393 puis 1280 px, et contrôler à 375 px | Pas de débordement horizontal bloquant, contenus lisibles, contrôles accessibles | À exécuter |
| T17 | Inspecter URL, logs, stockages et sortie de la liste après saisie | Aucune coordonnée patient dans URL/logs/localStorage/sessionStorage ; pas de traceur tiers | À exécuter |
| T18 | Arrêter le mock, tenter lecture ou création, relancer et réessayer | Erreur réseau contrôlée, reprise, pas de résultat vide ou succès trompeur | À exécuter |

Pour T04, la réinitialisation des filtres ne peut pas inventer des créneaux lorsque le serveur renvoie toujours `[]` : observer l'action puis désactiver le scénario pour vérifier le retour des données. Pour T15, joindre un contrôle des annonces avec un lecteur d'écran lorsque le matériel et les compétences ont été préparés ; à défaut, tracer explicitement la limite plutôt qu'affirmer une conformité complète.

Pour chaque T01–T18, ajouter : **résultat observé**, **preuve**, **anomalie éventuelle**, **correctif/commit**, **résultat après correction**.

## Contrôles de sécurité

| ID | Action de test | Attendu | Statut initial |
|---|---|---|---|
| S01 | Intercepter une réponse cabinet dans le test et mettre son nom à `<img src=x onerror="window.__cp4xss=1">` | Texte inerte, aucun élément image injecté, `window.__cp4xss` non défini ; restaurer les données | À exécuter |
| S02 | Envoyer une saisie invalide par le front, puis via un appel direct au mock | Front : aucun POST ; appel direct : 422 avec erreurs, pas de création | À exécuter |
| S03 | Double-clic en attente puis tentative sur un créneau déjà pris | Une requête pour le double-clic ; conflit contrôlé au second essai, pas de faux succès | À exécuter |
| S04 | Contrôler URL, console, stockages et GET demandes après saisie | Aucune fuite des coordonnées dans ces emplacements | À exécuter |
| S05 | Simuler 500, 409 et coupure réseau à la création | Pas de confirmation indue ; message, état et reprise cohérents | À exécuter |

Les payloads et interceptions restent strictement sur cette application locale de test. Ces cinq contrôles ne constituent pas un audit de sécurité exhaustif.

## Commandes et rapports

Compléter pour chaque commande : date, version, code de sortie, chemin du rapport et éventuelle limite.

- `npm run lint`
- `npm run build`
- `npm run test:unit`

Ne pas marquer « réussi » avant exécution. Les tests du mock fourni sont une vérification d'environnement, pas une preuve du code candidat.
