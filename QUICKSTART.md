# 🚀 Démarrage Rapide - Snake Game

## Installation et Lancement en 3 étapes

### Étape 1 : Installer les dépendances
```bash
cd snake-game
npm install
```
⏱️ Durée : environ 2-3 minutes

### Étape 2 : Lancer le jeu en mode développement
```bash
npm run electron
```
✅ Le jeu s'ouvrira automatiquement dans une fenêtre Electron

### Étape 3 (Optionnel) : Créer l'exécutable Windows
```bash
npm run dist-win
```
📦 Les fichiers .exe seront dans le dossier `dist/`

---

## Résolution de problèmes rapide

### Erreur "electron-is-dev not found"
```bash
npm install electron-is-dev --save
```

### Erreur lors de npm install
```bash
npm cache clean --force
npm install
```

### Le jeu ne démarre pas
1. Vérifiez que Node.js est installé : `node --version`
2. Fermez tous les terminaux et réessayez
3. Supprimez `node_modules` et relancez `npm install`

---

## Commandes Utiles

| Commande | Action |
|----------|--------|
| `npm run electron` | Lancer en mode développement |
| `npm run build` | Compiler React uniquement |
| `npm run dist-win` | Créer l'exécutable Windows |

---

**Prêt à jouer ! 🐍**
