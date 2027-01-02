# Nos jeux

Menu et jeux, tous publiés depuis ce dépôt (`simsim-1705.github.io`). Le menu est à la racine, chaque jeu a son dossier : `orapa-mine`, `codenames-duo`, `skyjo-duo`, `yams-duo`. L'adresse des jeux se règle dans la liste `GAMES` de `index.html`.

## Mettre à jour

1. « Add file », « Upload files », déposer `maj.zip` à la racine, sans l'ouvrir, puis « Commit changes ».
2. Le fichier `.github/workflows/publier.yml` range les fichiers du zip, supprime le zip et publie le site, en une à deux minutes. L'avancement est dans l'onglet « Actions ».
3. Coche verte : en ligne. Croix rouge : envoi refusé (zip illisible, fichier vide ou page incomplète), le site ne change pas.

Réglage nécessaire : Settings, Pages, Source « GitHub Actions ». Les anciens dépôts des jeux ne doivent plus être publiés (Settings, Pages, « Unpublish site »), sinon leur ancienne version passe devant les dossiers d'ici.

Le fichier `origine.txt` de chaque dossier sert à vérifier que l'adresse du jeu vient bien de ce dépôt. Le serveur d'envoi des notifications reste dans le dépôt `orapa-push`.

Quatre pages : Accueil (parties où l'on vous attend, puis les jeux), Parties (parties en ligne, tournois et adversaires), Trophées, Profil (avatar, thème, couleur, notifications, partage, transfert, sauvegarde, aide).

Adresses inconnues : `404.html` mène au jeu dont l'adresse contient le nom (`/Yams`, `/orapa`), sinon au menu. Un code d'invitation suit.

Titres en Bitter (Huerta Tipográfica, licence SIL OFL 1.1), incluse dans la page.

## Nom
À la première ouverture, du menu ou d'un jeu, un nom est demandé avant toute chose. Il est commun à tout. Un nom effacé est redemandé. Après une récupération de sauvegarde, c'est celui de la sauvegarde qui revient. Code : common/nom.js.

## Accueil

Une carte par jeu (Orapa Mine, Codenames Duo, Skyjo, Yams). La carte Orapa Mine affiche l’énigme du jour, la série et les parties « à vous » : ces informations sont lues dans les données du jeu (même adresse) et dans sa boîte aux lettres, sans rien modifier ni consommer. Actualisation toutes les 15 secondes. Les cartes du Yams et du Skyjo indiquent si le défi du jour est fait, et le score.

L'accueil liste chaque partie en ligne enregistrée où c'est à vous, ou avec une revanche proposée. Le menu lit pour cela le moteur de règles dans la page du jeu.

## Couleur de fond et sauvegarde
L'icône à curseurs, en haut, ouvre les réglages du menu.
- Thèmes : Rose, Crépuscule, Lavande, Océan, Forêt, Café, Encre, Sorbet. Chacune donne une nuance différente au menu et à chaque jeu, et remplace aussi le jaune des boutons, les dés, le dos des cartes et les plateaux d'Orapa.
- Le mode Auto, Clair ou Foncé se règle à part (Apparence) et vaut pour tous les thèmes.
- Couleurs simples : seize, la même pour le menu et tous les jeux.
- Les couleurs qui ont un sens dans un jeu ne changent jamais : gemmes d'Orapa, valeurs des cartes du Skyjo, vert et noir de Codenames.
- Un jeu réglé sur « Comme le menu » suit le menu. Un jeu qui a sa propre couleur (Réglages > Personnalisation) la garde ; le menu le signale et propose de tous les remettre d'accord.
- Ajouter un thème ou une couleur : listes `PALETTES` et `COLORS` de common/colors.js.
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

Mise à jour du serveur d'envoi : déposer `worker.js` dans le dépôt `orapa-push`, Cloudflare le publie tout seul. Le secret VAPID_KEY et le stockage KV ne changent pas. Ne déposez jamais la clé secrète sur GitHub.

## Raccourcis, bilan, transfert, partage
- L'étiquette « Marie : à vous » ouvre directement la partie.
- La page « Parties » liste les adversaires, avec les résultats additionnés des quatre jeux. Codenames Duo, coopératif, est compté à part. Un toucher ouvre la fiche.
- « Proposer une partie » accepte deux personnes pour le Skyjo et le Yams.
- Réglages, « Changer de téléphone » : un code à 12 caractères transfère les données de tous les jeux. Elles sont chiffrées sur le téléphone, gardées 24 h au plus et effacées après récupération.
- Réglages, « Partager l'application » : QR code, lien et mode d'emploi d'installation.
- Bandeau « Nouvelle version disponible » et pastille sur l'icône, comme dans les jeux.

## Sauvegarde automatique
Profil, « Sauvegarde automatique », « Activer » : une copie de tous les jeux part chaque jour sur le serveur de notifications, chiffrée avec un code de 16 caractères affiché une fois activée. En cas de téléphone perdu, ce code suffit sur un nouveau téléphone (même champ, ou celui de « Changer de téléphone »).

- Notez le code ailleurs que sur le téléphone. Il ne quitte jamais le téléphone : sans lui, la copie est illisible, et personne ne peut le retrouver.
- Le code donne accès à vos cartes et à vos mines cachées : ne le donnez pas à un joueur.
- La copie se fait quand le menu ou un jeu est ouvert : une par jour, et une dix minutes au plus tôt après une nouvelle partie, une revanche ou une mine posée. « Sauvegarder maintenant » en fait une tout de suite.
- Deux copies sont gardées : la plus récente et la dernière d'un jour précédent. Elles s'effacent après 180 jours sans nouvelle copie, ou avec « Arrêter et effacer la copie ».
- Parties en ligne : vos coups joués après la copie sont relus dans la boîte aux lettres à la première ouverture de chaque partie. Le jeu est bloqué pendant ce rattrapage, et attend le réseau s'il manque.
- Ne se retrouvent pas : une partie en ligne commencée après la dernière copie, une partie d'Orapa dont la mine a été posée après elle (le jeu le dit), et les parties jouées seul ou côte à côte depuis.
- Les notifications sont à réactiver sur le nouveau téléphone.

Code : common/garde.js et common/reprise.js. Il faut le script du serveur à jour.

## Trophées
28 trophées, dont 12 cachés, affichés « ??? » tant qu'ils ne sont pas gagnés. Ils sont gardés sur le téléphone (clé menu-trophees), compris dans la sauvegarde et le transfert, et ne sont pas rétroactifs. La section « Vos adversaires » montre ceux des joueurs rencontrés en ligne, s'ils ont la même version. Définitions et conditions : common/trophees.js et la fonction recordEnd de chaque jeu.

## Fiche d'un adversaire
Page « Parties », toucher un nom : score face à face, résultats par jeu, série en cours, records, six dernières parties, trophées, et les boutons « Proposer une partie » et « Lancer un tournoi ».

- Les victoires par jeu viennent des statistiques de chaque jeu, comme avant.
- Série, records et dernières parties viennent du journal (clé menu-journal, 500 parties au plus), tenu depuis cette version. Les parties finies de Yams, Skyjo et Codenames encore gardées sur le téléphone y entrent à l'ouverture du jeu ; celles d'Orapa, non.
- Avatar : choisi dans Profil, annoncé aux autres par les parties en ligne (message `ava`). Sans choix, c'est l'initiale du pseudo.

## Tournoi à deux
Une partie de chaque jeu contre la même personne, un score cumulé. Lancement depuis la fiche ou depuis « Proposer une partie ». Les quatre parties se jouent dans l'ordre voulu, même en parallèle, et chacun peut en lancer.

- Orapa, Skyjo, Yams : victoire 3 points, égalité 1 point. Codenames se joue ensemble : réussi, 2 points pour chacun.
- Seule la première partie compte, pas la revanche. Si la même manche est lancée deux fois, la première créée l'emporte.
- Il n'y a pas de serveur de tournoi : chaque téléphone compte de son côté les mêmes parties, repérées par un message `tour`. Les deux joueurs doivent avoir cette version.
- « Retirer ce tournoi » ne l'enlève que de ce téléphone.

Code : common/journal.js (journal et tournois), common/avatar.js, common/recit.js (fin racontée).
