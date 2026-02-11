// Composant principal de l'application qui gère les différents écrans
import React, { useState } from 'react';
import Menu from './components/Menu';
import Game from './components/Game';
import GameOver from './components/GameOver';

function App() {
  // États pour gérer les écrans
  const [gameState, setGameState] = useState('menu'); // 'menu', 'playing', 'gameover'
  const [currentScore, setCurrentScore] = useState(0);
  const [highScore, setHighScore] = useState(() => {
    // Récupérer le meilleur score depuis localStorage
    const saved = localStorage.getItem('snakeHighScore');
    return saved ? parseInt(saved, 10) : 0;
  });

  // Fonction pour démarrer une nouvelle partie
  const startGame = () => {
    setGameState('playing');
    setCurrentScore(0);
  };

  // Fonction appelée quand le jeu se termine
  const handleGameOver = (score) => {
    setCurrentScore(score);

    // Mettre à jour le meilleur score si nécessaire
    if (score > highScore) {
      setHighScore(score);
      localStorage.setItem('snakeHighScore', score.toString());
    }

    setGameState('gameover');
  };

  // Fonction pour retourner au menu
  const returnToMenu = () => {
    setGameState('menu');
  };

  // Fonction pour quitter l'application
  const quitGame = () => {
    if (window.confirm('Voulez-vous vraiment quitter le jeu ?')) {
      // En Electron, on peut fermer la fenêtre
      if (window.close) {
        window.close();
      }
    }
  };

  return (
    <div className="App">
      {gameState === 'menu' && (
        <Menu
          onStart={startGame}
          onQuit={quitGame}
          highScore={highScore}
        />
      )}

      {gameState === 'playing' && (
        <Game
          onGameOver={handleGameOver}
        />
      )}

      {gameState === 'gameover' && (
        <GameOver
          score={currentScore}
          highScore={highScore}
          onRestart={startGame}
          onMenu={returnToMenu}
        />
      )}
    </div>
  );
}

export default App;
