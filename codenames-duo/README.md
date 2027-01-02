# Codenames Duo

Jeu de mots coopératif pour deux joueurs, sur téléphone ou ordinateur. Version web personnelle et non officielle du jeu Codenames Duo, non affiliée à ses auteurs ni à son éditeur, Czech Games Edition. Elle ne reprend ni logo, ni illustrations, ni règles rédigées, ni liste de mots officielle.

## Pseudo et invitations

- Nom demandé à la première ouverture du menu ou d'un jeu, obligatoire dans tous les modes, commun à Orapa Mine, Codenames Duo, Skyjo, Yams et au menu. Il se change dans l'onglet « Jouer » ; un champ laissé vide reprend le nom précédent.
- Invitation : QR code, lien ou code. Le bouton « Scanner un QR code » ouvre la caméra dans le jeu. Sur iPhone, l'appareil photo ouvre Safari : la page propose alors de copier le code. La lecture du QR code charge au besoin jsQR depuis unpkg.
- Reconstruire la page après modification : `python3 build.py`.

## Règles

- Grille de 25 mots. 15 sont à trouver ensemble avant la fin des tours (9 en partie standard).
- Chacun a sa clé : 9 mots verts (à faire deviner), 3 assassins, 13 neutres. Un seul assassin est commun.
- À tour de rôle, un joueur écrit un indice (un mot et un nombre), l'autre désigne des mots. La couleur se lit sur la clé de celui qui a donné l'indice. Le premier indice de la partie revient au premier qui l'envoie.
- Vert : trouvé, le tour continue, sans limite de nombre. On peut s'arrêter après au moins un mot.
- Neutre : le tour se termine et le mot est marqué pour ce joueur. L'autre peut encore le désigner.
- Assassin : défaite immédiate.
- Chaque tour coûte un jeton Temps. Sans jeton restant : mort subite, plus d'indice, chacun désigne à son gré, toute erreur fait perdre.
- Quand les 9 verts d'un côté sont couverts, ce joueur ne donne plus d'indice.
- Indice invalide : le devineur peut le signaler avant la fin du tour. La partie perd un jeton, puis le tour continue.
- Score (9 tours, 9 erreurs seulement) : jetons restants dans la réserve, plus les jetons Affaire classée devant les joueurs, moins 1 après une mort subite.

### Variantes (écran « Règles »)

Une variante n'est retenue que si les deux joueurs la cochent.

- Indice 0 autorisé (il faut toujours désigner au moins un mot pour s'arrêter).
- Plusieurs indices d'affilée : après un tour, l'un ou l'autre peut donner le suivant, le premier envoyé l'emporte.
- Règles flexibles : noms composés et propres, acronymes, titres, homonymes, jeux de mots.
- Mission : nombre de tours et d'erreurs acceptables, à recopier du carnet. Si les deux saisies diffèrent, la partie est en 9-9. Au-delà des erreurs acceptables, une erreur coûte deux jetons ; s'il n'en reste qu'un, la partie est perdue.

## Fonctions

Partie en ligne différée ou en direct, sauvegarde et reprise, export et import, revanche sans reconnexion (la grille est tirée à tour de rôle), replay de fin de partie, statistiques locales, thème Auto, Clair ou Foncé, aide, notification.

**Navigation** : barre en bas (Accueil, Jouer, Statistiques, Réglages). Le thème, les notifications, l'aide et l'import ou export d'une sauvegarde sont dans Réglages. L'export de la partie en cours est dans le bouton « ⋯ », plus sous le plateau.

**Mode debug** : cinq touchers rapides sur le titre « Codenames Duo » affichent ou masquent les tests dans Réglages.

## Menu des jeux

Quand le site menu est publié à la racine de la même adresse, un bouton « Jeux » apparaît en haut de page.

## Héberger

Ce jeu est le dossier `codenames-duo` du dépôt `simsim-1705.github.io`, qui publie aussi le menu et les autres jeux. Adresse : https://simsim-1705.github.io/codenames-duo/

Pour mettre à jour, déposer `maj.zip` à la racine de ce dépôt (voir son README).

```
index.html             le jeu
mots.json              liste de mots
manifest.webmanifest   application installable
sw.js                  mode hors ligne
*.png, icon.svg        icônes
firebase-rules.json    à coller dans Firebase
README.md
```

## Mise en place de Firebase

L'adresse de la base d'Orapa Mine est déjà renseignée dans `index.html`, avec les mêmes règles : rien à faire. Les étapes suivantes ne servent que pour passer à un projet séparé (l'adresse de la ligne `const FB_URL` est alors à remplacer).

1. Sur console.firebase.google.com, « Créer un projet ». Google Analytics n'est pas nécessaire. Restez sur la formule Spark, sans carte bancaire.
2. Menu « Realtime Database » (pas Firestore), « Créer une base de données ». Choisir la région Belgique (europe-west1), puis le mode verrouillé.
3. Onglet « Règles » : remplacer tout par le contenu de `firebase-rules.json`, puis « Publier ».
4. Onglet « Données » : copier l'adresse affichée en haut, du type `https://NOM-default-rtdb.europe-west1.firebasedatabase.app`.
5. Dans `index.html`, chercher `const FB_URL=` et coller l'adresse entre les apostrophes. Redéposer le fichier.
6. Sur le site, toucher cinq fois le titre, puis dans Réglages « Mode debug », « Tester la boîte aux lettres ».

Aucune clé d'API ni application web à enregistrer. Les intitulés de la console peuvent différer un peu.

## Installer sur un téléphone

- Android (Chrome) : « Installer l'application » à l'accueil ou dans le menu.
- iPhone (Safari) : Partager, puis « Sur l'écran d'accueil ». Installer avant de commencer : Safari et l'application installée ne partagent pas les sauvegardes.

Les sauvegardes sont liées à l'adresse du site.

## Fonctionnement et limites de sécurité

- La partie est une liste d'événements numérotés que les deux appareils rejouent dans le même ordre. Les messages sont sauvegardés avant l'envoi, acquittés, et les doublons ignorés.
- En ligne, les messages sont chiffrés (AES-GCM, clé dérivée du code de 12 caractères par PBKDF2). Qui connaît le code peut tout lire et écrire.
- **Les deux clés sont présentes sur les deux appareils**, ce qui permet de répondre quand l'autre est absent. L'écran n'affiche que la vôtre, mais un joueur curieux peut lire l'autre dans les données du navigateur ou dans son export. Le jeu repose sur la confiance.
- Le fichier d'export contient les deux clés.
- Importer une sauvegarde plus ancienne que la partie en ligne en cours peut la bloquer. N'importez que la plus récente, et sur un seul appareil.
- Une partie en ligne est supprimée quand les deux joueurs le demandent, ou après 30 jours sans activité, mais seulement quand l'un des deux ouvre le jeu.
- Notification : le système peut la retarder ou la masquer (économie de batterie, mode concentration).
- La connexion directe dépend du réseau ; le code court dépend aussi du serveur public PeerJS. L'échange manuel contourne ce serveur, pas un réseau qui bloque la connexion directe.

## Liste de mots

`mots.json` est un tableau JSON. Ajoutez des noms communs en minuscules. Les tests refusent deux mots dont les quatre premières lettres sont identiques (accents ignorés), pour écarter les familles ; cette règle est plus stricte que le livret et vous pouvez la retirer du test.

## Structure du code

Tout est dans `index.html` : le moteur de règles (entre `LOGIC START` et `LOGIC END`, sans accès à la page), puis l'interface et le réseau.

Tests : `node tests/engine.test.js` et `node tests/e2e.test.js
node tests/pages.test.js` (le second nécessite Playwright et lance son faux serveur Firebase).

Les sauvegardes portent la version `save-1`. Ne la changer que si leur format change.

## Notifications

Cloche dans la partie en ligne, ou Réglages : « Me prévenir quand c'est à moi ». À activer sur chaque téléphone. Elles fonctionnent application fermée et passent par le serveur d'envoi d'Orapa Mine (aucun coup ni code n'y transite). Sur iPhone, le jeu doit être ouvert depuis l'icône de l'écran d'accueil. En partie en direct, la notification n'arrive que si le jeu est ouvert en arrière-plan.

## Notifications et présence

Aucune notification n'est envoyée à un joueur qui a la partie à l'écran (signal toutes les 10 secondes, périmé après 25 secondes, rangé sous la clé 000000 de son journal).

## Plusieurs parties en ligne

Toutes les parties en ligne sont listées à l'accueil, avec « Reprendre », « Supprimer » et la mention « à vous » (actualisation toutes les 15 secondes). Supprimer une partie l'efface aussi de la boîte aux lettres : les autres ne peuvent plus la reprendre. Une nouvelle partie en ligne ne remplace rien.

La partie en direct reste unique : seule une nouvelle partie en direct la remplace, après confirmation. Les parties en ligne ne l'écrasent pas. « Exporter » depuis l'accueil ne concerne que la partie ouverte en dernier ; pour une autre, reprenez-la d'abord. Une partie remplacée avant cette version n'est pas récupérable.

## Présentation

- Une couleur par jeu. Thème foncé : elle remplit la page. Thème clair : elle tient dans l'en-tête. Les feuilles et les cartes restent blanches.
- En partie : flèche de retour, scores, messages, et bouton « ⋯ » pour les indices déjà donnés, le code de la partie en ligne, la sauvegarde et les règles. Le code n'apparaît sur la page que tant que quelqu'un manque.
- La flèche ramène au menu si la partie a été ouverte depuis le menu, sinon à l'accueil du jeu.
- La clé se lit au pied de chaque mot : bandeau vert ✦ à faire deviner, bandeau noir ✕ assassin. Un mot trouvé devient vert avec ✓. En fin de partie, votre clé est à gauche et celle de l'autre à droite.
- Titres en Bitter (Huerta Tipográfica, licence SIL OFL 1.1), réduite aux caractères utiles et incluse dans la page. Le reste utilise la police du téléphone.

## Couleurs
Une couleur choisie remplace celle du jeu, dans les deux thèmes.

Réglages > Personnalisation : « Comme le menu » (au départ), « Par défaut » (l'aspect habituel) ou l'un des huit thèmes ou l'une des seize couleurs simples (liste dans le README du menu ; un thème donne une nuance à chaque jeu), avec une teinte claire et une teinte foncée selon le thème. Le choix reste sur ce téléphone.
La couleur change le fond. Les couleurs des mots ne changent pas.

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
À la fin : une courbe (mots trouvés indice après indice, meilleur indice, dernier mot ou mot fatal, erreurs), à toucher pour lire les valeurs, et « Partager en image » (PNG, avec les pseudos).

Une partie lancée depuis un tournoi du menu affiche le score du tournoi à la fin. Le détail est dans le README du menu.

## Partie suivante et réactions
- Votre coup joué, un bouton mène à la partie suivante où l'on vous attend, dans n'importe quel jeu : « Marie vous attend au Skyjo ». Il apparaît une à deux secondes après le coup, et aussi à la fin d'une partie. Les autres boîtes aux lettres sont relues toutes les 30 secondes tant que vous attendez.
- Le visage à côté du dernier coup de l'autre ouvre six réactions. La réaction s'affiche en grand chez lui, puis reste en bulle près des scores jusqu'à son prochain coup. En toucher une autre la remplace. Aucune notification n'est envoyée, et l'autre doit avoir cette version pour la voir.
- Une partie récupérée depuis une sauvegarde est remise à jour à sa première ouverture (détail dans le README du menu).

Code commun : common/attente.js, common/reagir.js, common/garde.js, common/reprise.js.
