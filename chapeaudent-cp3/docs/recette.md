# Recette CP3 — ChapeauDent (démonstrateur statique)
Date de rédaction : 17/11/2026. Statut honnête : les contrôles marqués **Réalisé (script)** ont été exécutés sur les fichiers ; ceux marqués **À exécuter (navigateur)** nécessitent un navigateur, Lighthouse ou l'URL publiée, non disponibles lors de la rédaction. Aucun résultat n'est inventé : à compléter après exécution.

## Contrastes mesurés (formule WCAG 2.x, calcul par script, à recouper avec un outil type Colour Contrast Analyser)
| Combinaison | Premier plan | Fond | Ratio | Verdict |
|---|---|---|---|---|
| Texte principal #1A2327 / fond #F5F8FA | #1A2327 | #F5F8FA | 14.99:1 | OK |
| Texte principal / surface #FFFFFF | #1A2327 | #FFFFFF | 15.99:1 | OK |
| Texte secondaire #4A5760 / surface | #4A5760 | #FFFFFF | 7.44:1 | OK |
| Texte secondaire / fond #F5F8FA | #4A5760 | #F5F8FA | 6.97:1 | OK |
| Bouton primaire blanc / #0B6E8F | #FFFFFF | #0B6E8F | 5.77:1 | OK |
| Bouton survol blanc / #08526B | #FFFFFF | #08526B | 8.64:1 | OK |
| Lien #0B6E8F / fond #F5F8FA | #0B6E8F | #F5F8FA | 5.41:1 | OK |
| Lien #0B6E8F / surface | #0B6E8F | #FFFFFF | 5.77:1 | OK |
| Bouton secondaire #08526B / blanc | #08526B | #FFFFFF | 8.64:1 | OK |
| Titre #08526B / teinte #E3F1F5 | #08526B | #E3F1F5 | 7.48:1 | OK |
| Erreur #C0392B / fond #FDEDEB | #C0392B | #FDEDEB | 4.79:1 | OK |
| Erreur #C0392B / blanc | #C0392B | #FFFFFF | 5.44:1 | OK |
| Titre succès #17744A / #E4F4EC | #17744A | #E4F4EC | 5.08:1 | OK |
| Texte #1A2327 / panneau #E4F4EC | #1A2327 | #E4F4EC | 14.05:1 | OK |
| Bouton désactivé #4A5760 / #E8EDF0 | #4A5760 | #E8EDF0 | 6.31:1 | OK |
| Bordure champ #6B7A83 / blanc (non-texte, ≥3) | #6B7A83 | #FFFFFF | 4.43:1 | OK |
| Bordure champ #6B7A83 / fond #F5F8FA | #6B7A83 | #F5F8FA | 4.16:1 | OK |
| Focus #08526B / fond #F5F8FA (non-texte) | #08526B | #F5F8FA | 8.1:1 | OK |
| Focus #08526B / blanc | #08526B | #FFFFFF | 8.64:1 | OK |
| Bordure bouton désactivé #6B7A83 / #E8EDF0 | #6B7A83 | #E8EDF0 | 3.76:1 | OK |
| Séparateur décoratif #C6CFD4 / blanc (décoratif) | #C6CFD4 | #FFFFFF | 1.58:1 | OK |
| Texte bandeau #08526B / #E3F1F5 | #08526B | #E3F1F5 | 7.48:1 | OK |

Notes : le séparateur #C6CFD4 (1,58:1) est strictement décoratif (jamais seul pour percevoir un champ) ; les champs utilisent #6B7A83 (4,43:1). Texte courant ≥ 16 px (1rem) partout. « Grand texte » non invoqué : tous les textes sont jugés au seuil 4,5:1. Focus : contour 3 px #08526B.

## Tests fonctionnels
| ID | Statut | Observation |
|---|---|---|
| F01 | À exécuter (navigateur) | Structure : le formulaire d'accueil cible resultats.html (GET) et la simulation est annoncée (vérifié dans le code) |
| F02 | À exécuter (navigateur) | Les 3 cartes sont dans le HTML sans masquage CSS (aucun display:none dans la feuille) |
| F03 | Réalisé (script) | Cabinet du Parc / mercredi 18 novembre 2026 à 14 h 30 présents dans cabinet.html, rendez-vous.html, confirmation.html |
| F04 | À exécuter (navigateur) | nom, prénom, e-mail portent required |
| F05 | À exécuter (navigateur) | e-mail : type=email + pattern exigeant « @ » et un point dans le domaine |
| F06 | À exécuter (navigateur) | Champs facultatifs sans required |
| F07 | À exécuter (navigateur) | Case rappel non cochée, sans name, non mémorisée |
| F08 | Réalisé (script) pour le code | 0 attribut name sur tous les contrôles, 0 champ caché, 0 script, 0 stockage ; contrôle de l'URL et du stockage en navigateur à exécuter |
| F09 | Réalisé (script) | confirmation.html est statique, affiche le scénario fixe |
| F10 | Réalisé (script) | Tous les liens internes et ancres résolus : 0 lien cassé, 0 href="#" |
| F11 | Réalisé (script) | Filtres, créneaux secondaires, jours, voir plus, agenda : button disabled + texte d'explication |
| F12 | À exécuter (navigateur) | Lien d'évitement en premier, ordre DOM = ordre visuel |
| F13 | À exécuter (navigateur) | 320/393/768/1280 px : CSS fluide (grid, flex-wrap, minmax(0,1fr), overflow-wrap) |
| F14 | À exécuter (navigateur) | Paysage, zoom 200 % |
| F15 | À exécuter (navigateur) | Deux navigateurs et versions à consigner |
| F16 | À exécuter (publication) | Chemins relatifs, 0 ressource http(s) distante (vérifié par script) |
| F17 | Réalisé (script) | noindex sur 5 pages, index sur l'accueil, titres uniques, descriptions, sitemap de l'accueil seul |
| F18 | À exécuter (DevTools) | Poids sur disque : voir README ; transfert réel à relever |

## Tests composants (manuels ciblés)
| ID | Statut | Observation |
|---|---|---|
| C01 | À exécuter (navigateur) | Libellés FR et EN (lang="en") présents sur composants.html ; clavier/focus à tester |
| C02 | À exécuter (navigateur) | Label for/id, aide et erreur reliées par aria-describedby (vérifié par script : 0 champ sans label) ; aria-invalid limité à l'exemple |
| C03 | À exécuter (navigateur) | Carte + état vide présents ; occurrences : resultats.html, confirmation.html |
| C04 | À exécuter (navigateur) | Lien d'évitement, aria-current, nav visible sur mobile |

## Contrôles automatisés réalisés
Balises équilibrées (6/6 pages), ids uniques, tous les champs étiquetés, 0 script, 0 ressource distante, 0 attribut name. Validation W3C HTML/CSS et deux rapports Lighthouse (mobile, desktop, seuil 85 en accessibilité) : **à exécuter et à joindre dans docs/preuves/**.
