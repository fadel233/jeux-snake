# 🐍 Snake Game - Electron + React

Un jeu Snake classique créé avec Electron et React pour Windows. Interface moderne avec thème sombre et Snake vert classique !

![Snake Game](https://img.shields.io/badge/Version-1.0.0-green) ![Platform](https://img.shields.io/badge/Platform-Windows-blue) ![License](https://img.shields.io/badge/License-MIT-yellow)

## 📋 Fonctionnalités

- ✅ Jeu Snake classique avec grille 20x20
- ✅ Contrôles au clavier (flèches directionnelles)
- ✅ Système de score en temps réel
- ✅ Sauvegarde du meilleur score (localStorage)
- ✅ Vitesse progressive (augmente tous les 5 points)
- ✅ Pause avec la touche ESPACE
- ✅ Écran Game Over avec possibilité de rejouer (touche R)
- ✅ Interface moderne avec thème sombre
- ✅ Rendu optimisé avec Canvas HTML5
- ✅ Application desktop Windows avec Electron

## 🎮 Règles du Jeu

1. **Objectif** : Mangez la nourriture rouge pour grandir et marquer des points
2. **Contrôles** : Utilisez les flèches ⬆️ ⬇️ ⬅️ ➡️ pour diriger le serpent
3. **Game Over** : Le jeu se termine si vous :
   - Heurtez un mur
   - Touchez votre propre corps
4. **Pause** : Appuyez sur ESPACE pour mettre en pause
5. **Recommencer** : Appuyez sur R après un Game Over

## 🚀 Installation

### Prérequis

- [Node.js](https://nodejs.org/) (version 16 ou supérieure)
- npm (inclus avec Node.js)
- Windows 10/11 (64-bit)

### Étapes d'installation

1. **Cloner ou télécharger le projet**
   ```bash
   cd snake-game
   ```

2. **Installer les dépendances**
   ```bash
   npm install
   ```

   Cette commande va installer :
   - React et React-DOM
   - Electron
   - electron-builder (pour créer l'exécutable)
   - Tous les outils de développement nécessaires

## 🎯 Utilisation

### Mode Développement

Pour tester le jeu en mode développement :

```bash
npm run electron
```

Cette commande :
- Démarre le serveur de développement React (port 3000)
- Lance automatiquement Electron
- Active les outils de développement (DevTools)

### Compiler l'application React

Si vous voulez juste compiler React sans lancer Electron :

```bash
npm run build
```

### Créer l'exécutable Windows (.exe)

Pour créer une version distribuable du jeu :

```bash
npm run dist-win
```

Cette commande va :
1. Compiler l'application React
2. Créer deux versions dans le dossier `dist/` :
   - **Installateur NSIS** : `Snake Game Setup 1.0.0.exe` (installateur classique)
   - **Version portable** : `Snake Game 1.0.0.exe` (exécutable autonome)

L'installateur permet :
- Choix du dossier d'installation
- Création d'un raccourci sur le bureau
- Création d'un raccourci dans le menu Démarrer
- Désinstallation propre via le Panneau de configuration

## 📁 Structure du Projet

```
snake-game/
├── electron/
│   └── main.js              # Fichier principal d'Electron
├── src/
│   ├── components/
│   │   ├── Game.js          # Composant principal du jeu (logique Snake)
│   │   ├── Menu.js          # Menu de démarrage
│   │   └── GameOver.js      # Écran de fin de partie
│   ├── styles/
│   │   └── App.css          # Styles CSS (thème sombre)
│   ├── App.js               # Composant React principal
│   └── index.js             # Point d'entrée React
├── public/
│   └── index.html           # Template HTML
├── assets/
│   └── icon.ico             # Icône de l'application
├── package.json             # Configuration npm et scripts
└── README.md                # Ce fichier
```

## ⚙️ Configuration

### Modifier la taille de la grille

Dans `src/components/Game.js`, modifiez :
```javascript
const GRID_SIZE = 20;  // Nombre de cases (20x20)
const CELL_SIZE = 30;  // Taille de chaque case en pixels
```

### Modifier la vitesse initiale

```javascript
const INITIAL_SPEED = 150;      // Vitesse de départ (ms)
const SPEED_INCREMENT = 10;     // Augmentation de vitesse
```

### Changer l'augmentation de vitesse

Dans la fonction `gameLoop` :
```javascript
if (newScore % 5 === 0 && gameSpeed > 50) {
  // Vitesse augmente tous les 5 points
  // Modifiez le "5" pour changer la fréquence
}
```

## 🎨 Personnalisation des Couleurs

Dans `src/styles/App.css`, vous pouvez modifier :

- **Couleur du serpent** : `.game-canvas` et styles du serpent
- **Couleur de la nourriture** : Cherchez `#ff0000`
- **Couleur du thème** : Modifiez `#00ff00` (vert) par une autre couleur
- **Fond** : Modifiez `#000000` et les dégradés

## 🛠️ Scripts npm Disponibles

| Commande | Description |
|----------|-------------|
| `npm start` | Lance le serveur de développement React uniquement |
| `npm run build` | Compile React pour la production |
| `npm run electron` | Lance l'application en mode développement |
| `npm run electron-dev` | Lance Electron avec le build existant |
| `npm run dist-win` | Crée l'exécutable Windows (installateur + portable) |
| `npm run dist-win-portable` | Crée uniquement la version portable |
| `npm run pack` | Crée un package sans installateur (pour tests) |

## 🐛 Dépannage

### Le jeu ne se lance pas

1. Vérifiez que Node.js est installé :
   ```bash
   node --version
   npm --version
   ```

2. Réinstallez les dépendances :
   ```bash
   rm -rf node_modules
   npm install
   ```

### Erreur lors de la compilation

- Vérifiez que vous avez assez d'espace disque
- Fermez tous les antivirus temporairement (ils peuvent bloquer electron-builder)
- Exécutez en tant qu'administrateur si nécessaire

### Le canvas est noir/vide

- Vérifiez la console du navigateur (F12 en mode dev)
- Assurez-vous que les dimensions du canvas sont correctes
- Rechargez la page (Ctrl+R)

### Problème de performance

- Le jeu utilise `requestAnimationFrame` et Canvas pour de bonnes performances
- Si le jeu est lent, vérifiez que vous n'avez pas d'autres applications lourdes en cours

## 📝 Notes Techniques

### Architecture

- **Frontend** : React 18 avec Hooks (useState, useEffect, useCallback, useRef)
- **Desktop** : Electron 28
- **Rendu** : Canvas HTML5 pour des performances optimales
- **Stockage** : localStorage pour sauvegarder le meilleur score
- **Build** : electron-builder pour créer les exécutables Windows

### Optimisations

- Utilisation de `useRef` pour éviter les problèmes de closure
- Rendu Canvas optimisé (pas de re-render React inutile)
- Gestion efficace de la boucle de jeu avec `setInterval`
- Prévention des demi-tours impossibles

### Sécurité Electron

- `nodeIntegration: false` : Node.js désactivé dans le renderer
- `contextIsolation: true` : Isolation du contexte pour la sécurité
- Pas d'accès direct au système de fichiers depuis React

## 📄 Licence

MIT License - Vous êtes libre d'utiliser, modifier et distribuer ce projet.

## 🤝 Contribution

Ce projet est open source. N'hésitez pas à :
- Signaler des bugs
- Proposer des améliorations
- Ajouter de nouvelles fonctionnalités

## 🎯 Améliorations Futures Possibles

- [ ] Différents niveaux de difficulté
- [ ] Obstacles sur la grille
- [ ] Mode multijoueur local
- [ ] Thèmes de couleurs personnalisables
- [ ] Sons et effets sonores
- [ ] Leaderboard avec plusieurs scores
- [ ] Power-ups spéciaux
- [ ] Mode infini sans augmentation de vitesse

## 📞 Support


**Bon jeu ! 🐍**

Créé avec ❤️ en Electron + React
