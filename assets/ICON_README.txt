INSTRUCTIONS POUR L'ICÔNE DE L'APPLICATION
==========================================

Pour créer une icône pour votre application Snake, vous avez plusieurs options :

OPTION 1 : Utiliser un générateur en ligne (Recommandé)
--------------------------------------------------------
1. Allez sur : https://convertio.co/png-ico/
2. Créez ou trouvez une image PNG de serpent (512x512 pixels minimum)
3. Convertissez-la en fichier .ico
4. Téléchargez le fichier et renommez-le "icon.ico"
5. Placez-le dans ce dossier (assets/)

OPTION 2 : Utiliser des outils Windows
---------------------------------------
1. Créez une image dans Paint ou un autre logiciel
2. Utilisez un convertisseur comme IcoFX ou GIMP
3. Sauvegardez en tant que "icon.ico" dans ce dossier

OPTION 3 : Utiliser une icône simple de serpent
------------------------------------------------
Cherchez "snake icon" ou "serpent icône" sur des sites d'icônes gratuites :
- https://www.flaticon.com/
- https://icons8.com/
- https://www.iconfinder.com/

Assurez-vous que l'icône est :
- Au format .ico
- Au moins 256x256 pixels
- Nommée exactement "icon.ico"

ICÔNE TEMPORAIRE
----------------
Si vous n'avez pas d'icône pour le moment, l'application fonctionnera quand même.
Electron utilisera l'icône par défaut.

Pour compiler l'application sans icône personnalisée :
- Commentez la ligne "icon: ..." dans electron/main.js
- Commentez la ligne "icon: ..." dans package.json (section build.win)

CRÉATION RAPIDE AVEC IMAGEMAGICK (si installé)
-----------------------------------------------
Si vous avez ImageMagick installé :

convert -size 256x256 xc:transparent -fill green -draw "circle 128,128 128,64" icon.ico

Cette commande crée un cercle vert simple qui peut servir d'icône temporaire.

NOTE IMPORTANTE
---------------
L'icône est utilisée pour :
1. La fenêtre de l'application
2. La barre des tâches Windows
3. Le fichier .exe final
4. L'installateur

Sans icône personnalisée, le jeu fonctionnera parfaitement, mais avec l'icône Electron par défaut.
