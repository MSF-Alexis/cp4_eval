# Diagnostic CP4 — À compléter

## Contexte

Renseigner date, commit, navigateur, versions, interface concernée et scénario API. Préciser s'il s'agit d'une anomalie rencontrée ou de l'incident fourni INC-01.

## Reproduction minimale

Décrire les données fictives et les actions nécessaires. Fournir le résultat attendu, le résultat obtenu et une preuve avant correction. Rendre la reproduction indépendante d'un état serveur inconnu.

## Hypothèses et investigation

Lister les hypothèses testées et ce qui les confirme ou les écarte. Joindre au moins une preuve liée à l'outil effectivement utilisé : onglet réseau, point d'arrêt, analyse statique ou assertion échouée.

## Cause identifiée

Expliquer la cause précise avec référence au fichier et à la fonction. Distinguer le symptôme visible de la cause technique.

## Correction

Expliquer la modification et sa justification. Fournir le commit ou le diff. Décrire les effets de bord contrôlés et l'impact sur sécurité/accessibilité.

## Non-régression

Identifier le test ajouté ou complété, montrer son échec sur le défaut puis sa réussite après correction, et consigner le résultat de la campagne pertinente. Ne pas substituer les tests du mock aux tests du front.

## Transmission

Terminer par un bref message destiné au responsable produit : conséquence utilisateur, état de résolution, risque ou limite restant à traiter. Le document doit prouver une démarche suivie, pas une liste d'outils connus.
