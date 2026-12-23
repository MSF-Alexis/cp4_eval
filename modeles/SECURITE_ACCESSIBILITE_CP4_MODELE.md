# Sécurité et accessibilité CP4 — À compléter

## Périmètre et données

Préciser qu'il s'agit d'un prototype local, sans données réelles, authentification ou envoi de rappel. Lister les champs recueillis, les champs retirés depuis CP3 et les raisons. Indiquer où les données existent, quand elles disparaissent et ce qui est retourné par l'API.

## Choix de protection

Expliquer le rendu de texte externe, la validation front, le contrôle des réponses HTTP, la gestion des erreurs, la prévention des doubles clics et l'absence de secrets front. Identifier les fichiers et fonctions concernés.

Distinguer clairement ce qui est démontré du côté client et ce qui doit être assuré par le serveur de production : validation métier, contrôle d'accès, concurrence, protection des données et transport adapté. Ne pas qualifier la simple présence de Javascript ou CORS de protection suffisante.

## Résultats de sécurité

Reporter S01–S05 de la recette : protocole, résultat observé, preuve et correctif éventuel. Si un cas échoue, le conserver dans la trace et ajouter la vérification après correction.

## Accessibilité interactive

Décrire les contrôles réellement effectués : clavier, ordre et visibilité du focus, labels, regroupements de sélection, erreurs liées aux champs, annonce des mises à jour et conservation des données lors d'un échec. Documenter l'état après envoi invalide et après succès.

Joindre les vues 393/1280 px et le contrôle 375 px ; expliquer les éventuelles limites de vérification au lecteur d'écran. Ne pas déduire une conformité RGAA globale du seul résultat d'un outil.

## Information et options

Documenter l'information de confidentialité, la portée limitée de l'accusé de lecture, l'option facultative de rappel, l'absence de traceurs tiers et le choix retenu pour les cookies. Ne pas inventer de traitement marketing ni de garantie de conformité médicale en production.

## Limites connues

Lister les limites réellement constatées, leur conséquence et la suite à prévoir. Mentionner que les endpoints de contrôle du mock sont réservés à l'environnement pédagogique.
