# Skyjo (version personnelle non officielle)

Jeu de cartes à deux, sur téléphone. Sans lien avec l'éditeur du jeu ; visuels propres à ce dépôt.

## Pseudo et invitations

- Nom demandé à la première ouverture du menu ou d'un jeu, obligatoire dans tous les modes, commun à Orapa Mine, Codenames Duo, Skyjo, Yams et au menu. Il se change dans l'onglet « Jouer » ; un champ laissé vide reprend le nom précédent.
- Invitation : QR code, lien ou code. Le bouton « Scanner un QR code » ouvre la caméra dans le jeu. Sur iPhone, l'appareil photo ouvre Safari : la page propose alors de copier le code. La lecture du QR code charge au besoin jsQR depuis unpkg.

## Publier

Ce jeu est le dossier `skyjo-duo` du dépôt `simsim-1705.github.io`, qui publie aussi le menu et les autres jeux. Adresse : https://simsim-1705.github.io/skyjo-duo/

Pour mettre à jour, déposer `maj.zip` à la racine de ce dépôt (voir son README).

Firebase : la base d'Orapa Mine est réutilisée. Pour jouer à trois, publier une fois les règles de `firebase-rules.json` (console Firebase, Realtime Database, Règles).

## Jouer

En ligne (différé, code de 12 caractères) ou en direct (code court ou échange manuel). Navigation en bas : Accueil, Jouer, Statistiques, Réglages. Cinq touchers sur le titre affichent le mode debug.

## À trois

En ligne seulement (la connexion directe reste à deux). Choisir « 3 » avant « Créer une partie », partager le code ou le QR code, puis « Lancer la partie » quand les deux autres sont dans la salle d'attente. Les trois doivent avoir la dernière version du jeu. Il faut publier les règles de `firebase-rules.json` (ajout de `third`), sinon le troisième joueur est refusé. Si un joueur s'arrête, la partie se bloque et doit être abandonnée.

## Règles appliquées

150 cartes de -2 à 12, 12 cartes par joueur en 4 colonnes, 2 retournées au départ. Défausse : échange obligatoire. Pioche : garder, ou défausser puis retourner une carte. Colonne de trois valeurs identiques retirée. Dernier tour quand un joueur a tout retourné ; son total positif est doublé s'il n'est pas strictement le plus bas. Fin à 100 points, le plus bas gagne. Les lignes identiques ne comptent pas.

## Extension (facultative)

Case « Extension (13, -4, Étoile) » sous le pseudo, à cocher avant de créer une partie (deux ou trois joueurs). Seul le créateur choisit ; l'en-tête de la partie affiche « Extension ». Tous les joueurs doivent avoir la dernière version du jeu.

- Cartes ajoutées : dix 13, un -4, trois Étoiles (164 cartes).
- Un 13 retourné à la mise en place, ou retourné après avoir défaussé la carte piochée, permet de regarder en secret une de ses cartes cachées. Elle n'est montrée qu'une fois.
- Aucun pouvoir pour un 13 pris à la défausse, pioché puis posé, ou révélé au décompte.
- L'Étoile remplace n'importe quelle valeur dans une colonne : une colonne complétée ainsi est retirée d'office. L'Étoile retirée passe sous les autres cartes. Une Étoile dans la défausse peut être prise.
- Hors colonne, l'Étoile vaut 20 points (au décompte comme pour désigner qui commence).

Ce sont des règles de table, pas une reprise certifiée de l'extension du commerce : en cas d'écart, le feuillet de la boîte fait foi.

## Limite

Les deux téléphones connaissent la pioche et les cartes cachées (elles découlent d'une graine partagée). Rien ne les affiche, mais un joueur qui bricole le navigateur pourrait les lire.

## Notifications

Cloche dans la partie en ligne, ou Réglages : « Me prévenir quand c'est à moi ». À activer sur chaque téléphone. Elles fonctionnent application fermée et passent par le serveur d'envoi d'Orapa Mine (aucun coup ni code n'y transite). Sur iPhone, le jeu doit être ouvert depuis l'icône de l'écran d'accueil. En partie en direct, la notification n'arrive que si le jeu est ouvert en arrière-plan.

## Notifications et présence

Aucune notification n'est envoyée à un joueur qui a la partie à l'écran (signal toutes les 10 secondes, périmé après 25 secondes, rangé sous la clé 000000 de son journal).

## Plusieurs parties en ligne

Toutes les parties en ligne sont listées à l'accueil, avec « Reprendre », « Supprimer » et la mention « à vous » (actualisation toutes les 15 secondes). Supprimer une partie l'efface aussi de la boîte aux lettres : les autres ne peuvent plus la reprendre. Une nouvelle partie en ligne ne remplace rien.

La partie en direct reste unique : seule une nouvelle partie en direct la remplace, après confirmation. Les parties en ligne ne l'écrasent pas. « Exporter » depuis l'accueil ne concerne que la partie ouverte en dernier ; pour une autre, reprenez-la d'abord. Une partie remplacée avant cette version n'est pas récupérable.

## Présentation

- Une couleur par jeu. Thème foncé : elle remplit la page. Thème clair : elle tient dans l'en-tête. Les feuilles et les cartes restent blanches.
- En partie : flèche de retour, scores, messages, et bouton « ⋯ » pour le détail des coups de la manche, le code de la partie en ligne, la sauvegarde et les règles. Le code n'apparaît sur la page que tant que quelqu'un manque.
- La flèche ramène au menu si la partie a été ouverte depuis le menu, sinon à l'accueil du jeu.
- À chaque manche, la plus forte somme des deux cartes retournées commence (égalité : tirage). Les parties créées avant cette règle gardent l'ancienne : celui qui a terminé la manche commence la suivante.
- Titres en Bitter (Huerta Tipográfica, licence SIL OFL 1.1), réduite aux caractères utiles et incluse dans la page. Le reste utilise la police du téléphone.

## Couleurs
Une couleur choisie remplace celle du jeu, dans les deux thèmes.

Réglages > Personnalisation : « Comme le menu » (au départ), « Par défaut » (l'aspect habituel) ou l'un des huit thèmes ou l'une des seize couleurs simples (liste dans le README du menu ; un thème donne une nuance à chaque jeu), avec une teinte claire et une teinte foncée selon le thème. Le choix reste sur ce téléphone.
La couleur change le fond et le dos des cartes.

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

## Sons, tutoriel, dernier coup
- Sons synthétisés sur place, à couper dans Réglages. Le mode silencieux de l'iPhone les coupe aussi.
- Tutoriel en six étapes, proposé à la première ouverture et rejouable depuis Réglages.
- Le dernier coup de l'autre joueur se rejoue une fois à l'ouverture, puis avec le bouton ↻.
- Les statistiques comptent les résultats par adversaire ; le menu en fait la somme dans « Bilan ».

## Trophées
Une partie des 28 trophées communs se gagne dans ce jeu ; la liste est dans le menu. Ils comptent à partir de la première ouverture de la version qui les apporte. Un bandeau les annonce. Dans une partie en ligne, l'autre joueur reçoit la liste de vos trophées visibles et le nombre de vos trophées cachés, jamais leur nom.

## Fin de partie racontée, tournoi
À la fin : une courbe (totaux manche après manche, manche où le gagnant a pris la tête pour de bon, meilleure et plus lourde manche), à toucher pour lire les valeurs, et « Partager en image » (PNG, avec les pseudos). Les cartes volent de la pioche à la main, de la main à la grille et de la grille à la défausse, et se retournent en route ; les coups de l'autre se voient de la même façon. Sans animation si le téléphone demande de réduire les animations.

Une partie lancée depuis un tournoi du menu affiche le score du tournoi à la fin. Le détail est dans le README du menu.

## Partie suivante et réactions
- Votre coup joué, un bouton mène à la partie suivante où l'on vous attend, dans n'importe quel jeu : « Marie vous attend au Skyjo ». Il apparaît une à deux secondes après le coup, et aussi à la fin d'une partie. Les autres boîtes aux lettres sont relues toutes les 30 secondes tant que vous attendez.
- Le visage à côté du dernier coup de l'autre ouvre six réactions. La réaction s'affiche en grand chez lui, puis reste en bulle près des scores jusqu'à son prochain coup. En toucher une autre la remplace. Aucune notification n'est envoyée, et l'autre doit avoir cette version pour la voir.
- Une partie récupérée depuis une sauvegarde est remise à jour à sa première ouverture (détail dans le README du menu).

Code commun : common/attente.js, common/reagir.js, common/garde.js, common/reprise.js.

## Défi du jour
Une manche seul, avec les mêmes cartes pour tout le monde (tirage calculé à partir de la date). Elle s'arrête quand toutes vos cartes sont visibles, ou après 15 tours ; les cartes encore cachées comptent alors. Une seule tentative par jour, reprise possible si vous quittez en route. Le défi ne compte ni dans les victoires ni pour les trophées de partie. « Partager » copie le score, sans montrer les cartes.

## Classement de la semaine
Du lundi au dimanche, entre les personnes avec qui vous avez joué en ligne.

- Moyenne des scores par jour, la plus basse est en tête. Un jour manqué compte 30. Un jour que personne n'a joué ne compte pas, et le jour en cours n'est jamais compté comme manqué.
- Le score du jour des autres reste caché (✓) tant que vous n'avez pas joué le vôtre.
- Chaque téléphone dépose ses scores sur le serveur de notifications, chiffrés avec le code d'une partie jouée ensemble, et lit ceux des autres. Conservation : 21 jours. Douze codes au plus, trois par personne. Lecture à l'ouverture de l'accueil, puis toutes les cinq minutes.
- Les personnes sont reconnues à leur pseudo. Deux adversaires qui ne se connaissent pas ne se voient pas entre eux : chacun a son propre classement.
- Il faut le script du serveur à jour (worker.js du dépôt orapa-push).

Code : common/semaine.js ; réglages `DEFI_TOURS` dans skyjo/engine.js et `MANQUE` dans common/semaine.js.
