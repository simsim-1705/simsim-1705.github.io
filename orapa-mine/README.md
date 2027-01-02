# Orapa Mine en ligne

Version web d'**Orapa Mine**, un jeu de déduction à deux joueurs. Chacun cache cinq gemmes dans une mine, envoie des rayons depuis le pourtour pour deviner celles de l'adversaire, et le premier qui reconstitue la mine adverse gagne.

Le jeu tient dans un seul fichier (`index.html`, sans dépendance à installer). Il se joue dans le navigateur d'un téléphone ou d'un ordinateur, et peut s'installer comme une application.

Projet personnel, non affilié aux auteurs ni à l'éditeur du jeu de société. Il ne reprend ni règles rédigées ni illustrations officielles.

## Pseudo et invitations

- Nom demandé à la première ouverture du menu ou d'un jeu, obligatoire dans tous les modes, commun à Orapa Mine, Codenames Duo, Skyjo, Yams et au menu. Il se change dans l'onglet « Jouer » ; un champ laissé vide reprend le nom précédent.
- Invitation : QR code, lien ou code. Le bouton « Scanner un QR code » ouvre la caméra dans le jeu. Sur iPhone, l'appareil photo ouvre Safari : la page propose alors de copier le code. La lecture du QR code charge au besoin jsQR depuis unpkg.

## Jouer

Ouvrez l'adresse du site (GitHub Pages) sur chaque appareil. Trois façons de jouer :

| Mode | Principe |
|---|---|
| **Partie en ligne** | Un joueur crée une partie et donne un code de 12 caractères à l'autre, une seule fois. Ensuite chacun joue quand il veut : les coups attendent dans une boîte aux lettres chiffrée. |
| **Partie en direct** | Les deux joueurs sont connectés en même temps (connexion directe entre navigateurs, avec un code à 4 caractères ou un échange manuel de codes si le réseau bloque). |
| **Énigme en solo** | L'ordinateur cache une mine, vous la cherchez seul. Le score est le nombre de rayons et de questions utilisés. |

Une barre en bas donne accès à quatre pages : Accueil, Jouer, Statistiques et Réglages (apparence, notifications, sons, aide, règles en bref, sauvegarde). Le bouton « ? » en haut à droite rappelle les couleurs, les formes et les commandes.

### Le plateau

La mine fait 10 colonnes sur 8 lignes. Les 36 points d'entrée sont repérés comme sur le plateau d'origine :

- en haut, de 1 à 10 ;
- à droite, de 11 à 18 ;
- en bas, de I à R ;
- à gauche, de A à H.

Une case se nomme par sa ligne et sa colonne, par exemple **C2** (ligne C, colonne 2).

### Un tour

À votre tour, vous faites une seule action :

1. **Envoyer un rayon** depuis un point du pourtour. Le rayon va tout droit, repart en arrière sur une face droite d'une gemme, tourne de 90 degrés sur une face diagonale, et prend la couleur résultant de toutes les gemmes touchées.
2. **Poser une question sur une case** : l'adversaire répond par la couleur de la gemme qui l'occupe, ou « vide ».
3. **Proposer votre solution** : deux essais, le second raté vous élimine.

La grille d'annotation sert à noter vos hypothèses. Une case de forme inconnue se marque d'un point. L'option « Vérificateur d'hypothèse » rejoue vos rayons sur votre grille et signale ceux qu'elle contredit.

### Les gemmes

Boîte de base : un grand triangle bleu, un grand triangle blanc, un losange blanc, un parallélogramme rouge et un triangle jaune. Deux extensions sont proposées, activées par un vote des deux joueurs avant le placement :

- **Diamant** : petit triangle transparent, il dévie le rayon sans changer sa couleur.
- **Corps noir** : deux carrés accolés, il absorbe le rayon.

Chacun place ses gemmes à la main, par glisser-déposer ou en touchant la pièce puis la case. Un bouton « Au hasard » est disponible.

## Fonctions

- Parties à deux en ligne (asynchrone) ou en direct, et énigme en solo.
- Reprise après fermeture de la page, sauvegarde automatique dans le navigateur, reconnexion après une coupure.
- Revanche sans refaire la connexion.
- Écran de fin avec le résultat. Après une défaite à deux, le perdant choisit de voir la solution ou de continuer à chercher : réponses calculées sur place, essais illimités, défaite toujours comptée, score envoyé au gagnant. Accepter une revanche met fin à la recherche.
- Animation du point d'entrée puis de sortie d'un rayon, sans jamais dessiner le trajet en cours de partie. Vibration sur Android. Désactivée si le téléphone demande moins d'animations.
- Pseudo affiché chez l'autre joueur (16 caractères au plus, non vérifié), obligatoire dans tous les modes.
- Plusieurs parties en ligne en même temps, listées à l'accueil avec reprise, suppression et mention « à vous ».
- Notification « à vous », même application fermée, pour les parties en ligne : bouton « Me prévenir quand c'est à moi » dans la partie, à activer par chacun. Elle passe par un petit serveur Cloudflare (dépôt `orapa-push`) qui ne reçoit que l'adresse de notification, ni coup ni code. Les essais sont dans le mode debug : cinq touchers rapprochés sur le titre « Orapa Mine » l'affichent ou le masquent (page Réglages).
- Accueil en onglets (En ligne, En direct, Solo). En partie : grille en haut, outils compacts, bandeau « à vous » ou « en attente », journal avec pastilles de couleur. Le détail des commandes est dans « ? », onglet Jouer.
- Lien d'invitation qui remplit le code (le code est placé après « # », il n'est pas envoyé à l'hébergeur).
- Tutoriel en six étapes, proposé à la première ouverture et rejouable depuis Réglages.
- Replay en fin de partie : chaque rayon se trace et change de couleur à chaque gemme touchée.
- Calendrier des énigmes du jour dans Statistiques.
- Tableau du jour : une fois votre énigme finie, le résultat de tous les joueurs du site (détail plus bas).
- Changement de téléphone : un code à 12 caractères transfère parties, série, statistiques, amis et pseudo. Le dépôt est chiffré et effacé après récupération, au plus tard après 24 heures. Ne pas jouer ensuite les mêmes parties sur les deux appareils. Les autorisations de notification sont à redonner.
- Export de toutes les parties dans un fichier ; à l'import, une copie plus ancienne ne remplace pas une partie plus récente.
- Statistiques par adversaire, pour les parties terminées à partir de cette version.
- Bouton « Jeux » vers le menu, quand celui-ci est publié à la racine de la même adresse.
- Replay des rayons en fin de partie.
- Export et import de la sauvegarde (fichier ou texte collé), à l'accueil et depuis la partie (bloc Options).
- Compteur d'actions : rayons et questions de chaque joueur en partie à deux, rayons, questions et actions en solo.
- Statistiques simples (parties jouées, victoires, scores solo, série de jours de l'énigme du jour), conservées dans le navigateur.
- Énigme du jour : une mine identique pour tout le monde à une date donnée, en règles de base, sans serveur.
- Notification et vibration quand c'est votre tour, si le jeu reste ouvert en arrière-plan.
- Thème automatique, clair ou foncé.
- Application installable (PWA) avec mode hors ligne pour le solo.

## Plusieurs parties en ligne

Reprendre, créer ou rejoindre une partie en ligne n'écrase pas la partie en direct ou solo en cours : elle reste proposée à l'accueil.

La liste de l'accueil est mise à jour toutes les 15 secondes tant qu'il est affiché. La lecture ne consomme pas les coups en attente. Les notifications et le son ne concernent que la partie ouverte. L'export porte sur la dernière partie ouverte. Le direct et le solo gardent une seule sauvegarde.

## Énigme du jour

Le bouton « Énigme du jour » de l'accueil lance une énigme solo dont la mine est tirée de la date du jour. Deux joueurs qui l'ouvrent le même jour cherchent donc la même mine, sans aucun échange entre eux.

- Règles de base uniquement, pour que tout le monde joue la même énigme.
- Le score est le nombre d'actions (rayons et questions). Seule la première tentative de la journée compte. On peut rejouer, sans changer le score enregistré.
- La carte en tête d'accueil montre la série (jours d'affilée avec une énigme résolue, sans rattrapage), le record et les sept derniers jours.
- « Copier pour Slack » prépare un texte avec emojis, sans révéler la mine : 🟦 pour un rayon, 🟪 pour une question.
- L'historique des énigmes suit l'export et l'import de la sauvegarde.
- Rappel facultatif à 20 h (heure de Paris) si l'énigme du jour n'a pas été faite, à activer dans Réglages. Le serveur garde l'adresse de notification, les clés de chiffrement du téléphone, le dernier jour fait et la série, rien sur les parties. Il faut un stockage KV sur le Worker, qui sert aussi au duel et au changement de téléphone.
- La date est celle de l'appareil. Près de minuit, ou entre deux fuseaux horaires, deux joueurs peuvent donc avoir des énigmes différentes.

## Statistiques

Elles sont calculées et gardées dans le navigateur (`localStorage`). Elles ne sont pas partagées (seul l'historique des énigmes du jour suit une sauvegarde exportée), et disparaissent si le navigateur vide ses données. Un bouton « Remettre à zéro » les efface.

## Installer sur un téléphone

- **Android (Chrome)** : le jeu propose « Installer l'application » à l'accueil, ou via le menu du navigateur.
- **iPhone (Safari)** : bouton Partager, puis « Sur l'écran d'accueil ». Les notifications ne fonctionnent que dans l'application installée (iOS 16.4 ou plus récent).

Une partie sauvegardée est liée au navigateur ou à l'application où elle a été jouée. Safari et l'application installée ne partagent pas leur stockage.

## Héberger

Ce jeu est le dossier `orapa-mine` du dépôt `simsim-1705.github.io`, qui publie aussi le menu et les autres jeux. Adresse : https://simsim-1705.github.io/orapa-mine/

Pour mettre à jour, déposer `maj.zip` à la racine de ce dépôt (voir son README).

```
index.html               le jeu
manifest.webmanifest     description de l'application installable
sw.js                    service worker (mode hors ligne, mises à jour)
icons/                   icônes
firebase-rules.json      règles à coller dans Firebase (non utilisé par le site)
README.md                ce fichier
```

Le service worker charge toujours la dernière version quand le réseau est là. Après une mise à jour, fermer puis rouvrir l'application suffit.

## Parties en ligne : mise en place de Firebase

Le jeu a besoin d'un seul service externe : une base **Firebase Realtime Database** (formule gratuite Spark, sans carte bancaire). Une seule personne la crée, l'autre joueur n'a rien à faire.

1. Créer un projet dans la console Firebase, puis une Realtime Database en mode **verrouillé**, de préférence dans une région européenne.
2. Onglet **Règles** : coller le contenu de `firebase-rules.json`, puis publier.
3. Dans `index.html`, remplacer la constante `FB_URL` par l'adresse de votre base (`https://NOM-default-rtdb.REGION.firebasedatabase.app`).
4. Aucune connexion Firebase (Authentication) n'est utilisée, ni clé d'API : le jeu appelle l'interface REST de la base directement.
5. À l'accueil, le bouton « Tester la boîte aux lettres » vérifie que tout répond. Un message 401 signifie que les règles ne sont pas publiées.

### Fonctionnement et sécurité

- Le code de partie (12 caractères, environ 60 bits d'aléa) est tiré au hasard. Le jeu en dérive, par PBKDF2 (SHA-256, 100 000 itérations), une clé AES-GCM et l'identifiant de la partie dans la base.
- Chaque coup est chiffré dans le navigateur avant envoi. Firebase ne voit que des blocs illisibles rangés sous un identifiant secret.
- **Les mines ne quittent jamais les appareils.** Chaque téléphone calcule la réponse aux rayons et aux questions. L'adversaire doit donc ouvrir le jeu au moins une fois pour répondre à un rayon, et un coup n'est jamais résolu pendant que son téléphone est fermé.
- La sécurité repose sur le secret du code. Les règles n'authentifient personne : quiconque connaît le code peut lire et écrire dans la partie. Ne le publiez pas.
- Une partie est supprimée de la base quand les deux joueurs ont cliqué sur « Terminer et supprimer », ou après 30 jours sans activité, mais seulement quand l'un des deux ouvre le jeu (il n'y a pas de minuteur côté serveur).
- Formule Spark : 1 Go stocké et 10 Go de téléchargement par mois, très au-delà de ce qu'une partie consomme.

## Limites connues

- La livraison d'une notification n'est pas garantie : mode concentration ou économie de batterie peuvent la retarder ou la masquer.
- Un code de partie sert à un seul adversaire et à un seul appareil par joueur. Pour changer de téléphone en cours de partie, utiliser l'export et l'import de la sauvegarde.
- Le compteur d'une partie commencée avant cette version sous-estime les questions de l'adversaire, qui ne sont comptées que depuis.
- Le fichier d'export contient votre mine : ne l'envoyez pas à votre adversaire.
- Les formes des gemmes ont été relevées sur des photos du jeu : une erreur d'une case reste possible.
- Le mode solo se joue contre une mine tirée au hasard, pas contre un adversaire qui raisonne.

## Structure du code

Tout est dans `index.html` :

- le moteur (tirage de mines valides, tracé des rayons, mélange des couleurs), sans accès à la page ;
- le réseau : couche de messages numérotés et acquittés, transport direct (WebRTC) et transport par boîte aux lettres, sauvegarde et reprise ;
- l'interface, rendue en SVG.

Les sauvegardes portent un numéro de version (`save-1`). Si un changement casse leur format, il faut incrémenter ce numéro : les anciennes sont alors ignorées.

## Notifications et présence

Aucune notification n'est envoyée à un joueur qui a la partie à l'écran (signal toutes les 10 secondes, périmé après 25 secondes, rangé sous la clé 000000 de son journal).

## Présentation

- Une couleur par jeu. Thème foncé : elle remplit la page. Thème clair : elle tient dans l'en-tête. Les feuilles et les cartes restent blanches.
- En partie : flèche de retour, scores, messages, et bouton « ⋯ » pour les options, votre mine, le code de la partie en ligne, la sauvegarde et les règles. Le code n'apparaît sur la page que tant que quelqu'un manque.
- La flèche ramène au menu si la partie a été ouverte depuis le menu, sinon à l'accueil du jeu.
- Sous le plateau : l'état de la partie, les quatre outils, les couleurs et les formes en mode Annoter, puis les trois dernières lignes du journal.
- Titres en Bitter (Huerta Tipográfica, licence SIL OFL 1.1), réduite aux caractères utiles et incluse dans la page. Le reste utilise la police du téléphone.

## Couleurs
Une couleur choisie remplace celle du jeu, dans les deux thèmes.

Réglages > Personnalisation : « Comme le menu » (au départ), « Par défaut » (l'aspect habituel) ou l'un des huit thèmes ou l'une des seize couleurs simples (liste dans le README du menu ; un thème donne une nuance à chaque jeu), avec une teinte claire et une teinte foncée selon le thème. Le choix reste sur ce téléphone.
La couleur change le fond et votre mine (et la mine en solo). Pendant une partie à deux, celle de l'adversaire reste bleue ou rouge, la plus contrastée avec la vôtre. Avec un thème, les deux mines prennent deux de ses nuances.

## Invitations et notifications
On peut activer les notifications depuis le menu, et inviter un joueur déjà rencontré avec « Proposer une partie ».

## Messages
Dans une partie en ligne avec code, le bouton bulle ouvre la conversation (300 caractères par message, 100 gardés). Elle est chiffrée comme les coups et disparaît avec la partie. Les deux joueurs doivent avoir la version à jour. La notification « X vous a écrit » demande les notifications activées et le script du serveur d'envoi à jour (fichier worker.js du dépôt orapa-push).

## Suivi des parties en ligne
- Une partie sans activité est gardée 30 jours, puis supprimée. Les deux joueurs doivent avoir la version à jour : une ancienne version supprime au bout de 7 jours.
- La notification dit qui a joué et à quel jeu, et la toucher ouvre la bonne partie. Elle demande le script du serveur d'envoi à jour (worker.js du dépôt orapa-push) et une partie ouverte une fois par chacun, notifications activées. Sinon elle reste générique.
- Après 12 h sans coup de l'autre, un bouton « Relancer » apparaît dans la partie, une fois par jour, si l'autre a activé ses notifications.
- Un bandeau « Nouvelle version disponible » propose de recharger quand le site a changé. Le numéro est dans la balise « build » de index.html, calculé par common/stamp.py.
- L'icône de l'application porte une pastille avec le nombre de parties à jouer, si le téléphone le permet.

## Énigme corsée du week-end
Le samedi et le dimanche, l'énigme du jour se joue avec le diamant et le corps noir. Même série, même calendrier, même duel. Deux joueurs doivent avoir la même version pour avoir la même mine.

## Trophées
Une partie des 28 trophées communs se gagne dans ce jeu ; la liste est dans le menu. Ils comptent à partir de la première ouverture de la version qui les apporte. Un bandeau les annonce. Dans une partie en ligne, l'autre joueur reçoit la liste de vos trophées visibles et le nombre de vos trophées cachés, jamais leur nom.

## Fin de partie racontée, tournoi
À la fin : une courbe (gemmes touchées par les rayons et les questions, action après action, et rayon le plus parlant), à toucher pour lire les valeurs, et « Partager en image » (PNG, avec les pseudos). La courbe n'apparaît pas tant que le perdant peut encore chercher la mine, ni pour une partie commencée avant cette version. L'énigme du jour n'a pas d'image à partager. Une partie gagnée parce que l'autre a proposé deux solutions fausses est annoncée comme telle.

Une partie lancée depuis un tournoi du menu affiche le score du tournoi à la fin. Le détail est dans le README du menu.

## Partie suivante et réactions
- Votre coup joué, un bouton mène à la partie suivante où l'on vous attend, dans n'importe quel jeu : « Marie vous attend au Skyjo ». Il apparaît une à deux secondes après le coup, et aussi à la fin d'une partie. Les autres boîtes aux lettres sont relues toutes les 30 secondes tant que vous attendez.
- Le visage à côté du dernier coup de l'autre ouvre six réactions. La réaction s'affiche en grand chez lui, puis reste en bulle près des scores jusqu'à son prochain coup. En toucher une autre la remplace. Aucune notification n'est envoyée, et l'autre doit avoir cette version pour la voir.
- Une partie récupérée depuis une sauvegarde est remise à jour à sa première ouverture (détail dans le README du menu).

Code commun : common/attente.js, common/reagir.js, common/garde.js, common/reprise.js.

## Gemmes et couleurs
Chaque gemme et chaque repère porte un contour : encre sur un plateau clair, pâle sur un plateau foncé. Le blanc reste ainsi visible dans le thème clair, pendant la pose, le glissement et l'annotation. Un emplacement impossible est signalé par une croix en plus du rouge. Le contour est tracé (fonction piecesSVG), sans filtre CSS : Safari les ignore à l'intérieur d'un dessin.

## Tableau du jour
À l'accueil, sous l'énigme. Il réunit tous les joueurs du site qui ont fini l'énigme du jour, et reste fermé tant que vous n'avez pas fini la vôtre.

- Classement : énigmes résolues d'abord, par nombre d'actions, puis par nombre de solutions fausses. À égalité, même rang. Les énigmes non résolues sont en bas, sans rang.
- Le premier résultat envoyé par un téléphone est gardé : rejouer ou remettre les statistiques à zéro n'y change rien. Un changement de nom est repris.
- « Pas encore joué » liste vos adversaires en ligne absents du tableau. Ceux qui ont une version plus ancienne y figurent grâce au duel chiffré, qui continue de fonctionner.
- Noms et résultats sont en clair sur le serveur de notifications, effacés au bout de trois jours. Sans comptes, toute personne qui a l'adresse du site peut les lire, et un résultat peut être falsifié par quelqu'un qui sait faire.
- Lecture à la fin de l'énigme, à l'ouverture, puis toutes les trois minutes environ. Un résultat peut mettre une minute à apparaître chez les autres.
- Il faut le script du serveur à jour (worker.js du dépôt orapa-push).
