# Nos jeux

Page menu vers les jeux. À publier dans un dépôt public nommé `simsim-1705.github.io`, puis Settings, Pages, branche `main`, `/ (root)`.

Les jeux restent dans leurs propres dépôts. Leur adresse se règle dans la liste `GAMES` de `index.html`.

Le menu a un bouton de thème (Auto, Clair, Foncé), propre au menu, et un bouton « ? » qui décrit chaque jeu.

## Accueil

Une carte par jeu (Orapa Mine, Codenames Duo, Skyjo, Yams). La carte Orapa Mine affiche l’énigme du jour, la série et les parties « à vous » : ces informations sont lues dans les données du jeu (même adresse) et dans sa boîte aux lettres, sans rien modifier ni consommer. Actualisation toutes les 15 secondes.

Les cartes Codenames Duo, Skyjo et Yams affichent « À vous de jouer » ou « Revanche proposée » pour chaque partie en ligne enregistrée. Le menu lit pour cela le moteur de règles dans la page du jeu.

## Couleur de fond et sauvegarde
L'icône à curseurs, en haut, ouvre les réglages du menu.
- Couleur de fond : vaut pour le menu et pour les jeux réglés sur « Comme le menu ». Chaque jeu peut choisir la sienne dans Réglages > Personnalisation.
- Sauvegarde de tous les jeux : « Exporter » (fichier) ou « Copier le texte », puis « Importer » dans l'autre installation. Sont repris : parties, statistiques, pseudo et réglages. Les notifications sont à réactiver.
- Le fichier contient vos mines et vos cartes cachées : ne l'envoyez pas à l'autre joueur.
- Ne continuez pas une même partie en ligne sur les deux installations.
- Les mises à jour du site n'effacent rien ; la sauvegarde sert à changer de téléphone ou à réinstaller l'icône.

## Notifications
Réglages du menu (icône à curseurs) : une case par jeu, le rappel de 20 h pour l'énigme d'Orapa, « Tout activer » et « Tout couper ». Les parties déjà en cours tiennent compte du changement à leur prochaine ouverture.

## Proposer une partie
Les contacts sont les joueurs de vos parties en ligne qui ont un pseudo. Choisissez une personne et un jeu, puis « Créer une partie » dans le jeu. L'invitation apparaît chez l'autre dans le menu et dans les jeux, avec « Rejoindre », pendant 24 h. Elle est chiffrée avec le code d'une partie jouée ensemble.

La notification nomme le jeu et l'expéditeur si : le script du serveur d'envoi est à jour dans Cloudflare, et le contact a ouvert depuis la mise à jour une partie avec vous, notifications activées. Sinon elle reste générique.

La notification « X vous a écrit » (chat) passe aussi par ce script.

Mise à jour du serveur d'envoi : Cloudflare > Workers > orapa-push > modifier le code, remplacer tout par le contenu de script-cloudflare.txt, déployer. Le secret VAPID_KEY et le stockage KV ne changent pas.

## Raccourcis, bilan, transfert, partage
- L'étiquette « Marie : à vous » ouvre directement la partie.
- « Bilan » additionne les résultats par adversaire des quatre jeux. Codenames Duo, coopératif, est compté à part.
- « Proposer une partie » accepte deux personnes pour le Skyjo et le Yams.
- Réglages, « Changer de téléphone » : un code à 12 caractères transfère les données de tous les jeux. Elles sont chiffrées sur le téléphone, gardées 24 h au plus et effacées après récupération.
- Réglages, « Partager l'application » : QR code, lien et mode d'emploi d'installation.
- Bandeau « Nouvelle version disponible » et pastille sur l'icône, comme dans les jeux.

## Trophées
28 trophées, dont 12 cachés, affichés « ??? » tant qu'ils ne sont pas gagnés. Ils sont gardés sur le téléphone (clé menu-trophees), compris dans la sauvegarde et le transfert, et ne sont pas rétroactifs. La section « Vos adversaires » montre ceux des joueurs rencontrés en ligne, s'ils ont la même version. Définitions et conditions : common/trophees.js et la fonction recordEnd de chaque jeu.
