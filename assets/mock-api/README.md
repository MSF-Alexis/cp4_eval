# Mock API ChapeauDent

Ressource fournie pour évaluer le front-end ; ce n'est pas une API médicale de production. Aucun paquet externe. Données fictives, mémoire volatile, aucune authentification. Les coordonnées envoyées sont validées mais ni conservées ni renvoyées. Le serveur ne journalise pas les corps de requête.

## Lancer

Depuis ce dossier :

```sh
node --version
node server.mjs
```

Le formateur fixe la version Node compatible avec le projet front et prépare ses dépendances. Port : 4010, hôte : 127.0.0.1. Modifier le port avec la variable `PORT`. Origines autorisées : localhost/127.0.0.1 sur ports 5173 et 4173 ; les remplacer avec `node server.mjs --origins=http://localhost:5174` si nécessaire. Le client doit utiliser HTTP en local, sans HTTPS local ni contenu mixte. Ne pas exposer ce serveur au réseau.

## Lire et créer

Consulter `DOSSIER_EVALUATION_CP4.md`, deux niveaux plus haut, pour le contrat et les champs. Routes : GET `/health`, `/cabinets`, `/creneaux`, `/rendez-vous` ; POST `/rendez-vous`. JSON requis sur les corps de création/scénario ; sinon 415. Corps limité à 16 Kio.

## Scénarios curl

```sh
curl http://127.0.0.1:4010/health
curl -X POST http://127.0.0.1:4010/__demo/reset
curl -X POST http://127.0.0.1:4010/__demo/scenario -H 'Content-Type: application/json' -d '{"delayMs":1200}'
curl -X POST http://127.0.0.1:4010/__demo/scenario -H 'Content-Type: application/json' -d '{"failGet":true}'
curl -X POST http://127.0.0.1:4010/__demo/scenario -H 'Content-Type: application/json' -d '{"failGet":false}'
curl -X POST http://127.0.0.1:4010/__demo/reset
curl -X POST http://127.0.0.1:4010/__demo/scenario -H 'Content-Type: application/json' -d '{"emptySlots":true}'
curl -X POST http://127.0.0.1:4010/__demo/reset
curl -X POST http://127.0.0.1:4010/__demo/scenario -H 'Content-Type: application/json' -d '{"failPost":true}'
curl -X POST http://127.0.0.1:4010/__demo/reset
curl -X POST http://127.0.0.1:4010/__demo/scenario -H 'Content-Type: application/json' -d '{"conflictNextPost":true}'
```

Arrêter le serveur pour simuler la coupure réseau ; le relancer pour réessayer. `emptyAppointments` peut aussi simuler une liste de demandes vide. Une option reste active jusqu'à son remplacement ou un reset. Ne pas inclure ces commandes de contrôle dans l'interface patient.

## Équivalent PowerShell

```powershell
$api = 'http://127.0.0.1:4010'
Invoke-RestMethod "$api/health"
Invoke-RestMethod "$api/__demo/reset" -Method Post
Invoke-RestMethod "$api/__demo/scenario" -Method Post -ContentType 'application/json' -Body '{"delayMs":1200,"failPost":true}'
Invoke-RestMethod "$api/__demo/scenario" -Method Post -ContentType 'application/json' -Body '{"failPost":false}'
```

## Tests du mock fourni

```sh
node --test smoke.test.mjs
```

Ces tests vérifient la ressource fournie. **Ils ne comptent pas** comme tests unitaires du code front du candidat. Ils lancent leur propre serveur sur un port libre, sans changer l'instance manuelle 4010.

## Limites

Le mock partage une mémoire entre ses clients, n'authentifie personne, possède des routes de contrôle et accepte des données de test. Les fixtures sont fixes en novembre 2026. Un reset restaure les données ; aucun fichier n'est modifié. HTTP local et une liste CORS ne constituent pas une architecture de sécurité suffisante pour un véritable service de santé.
