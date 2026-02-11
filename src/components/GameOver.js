// Composant GameOver - Écran de fin de partie
import React, { useEffect } from 'react';

function GameOver({ score, highScore, onRestart, onMenu }) {
  const isNewHighScore = score === highScore && score > 0;

  // Gérer la touche R pour recommencer
  useEffect(() => {
    const handleKeyPress = (e) => {
      if (e.key === 'r' || e.key === 'R') {
        onRestart();
      }
    };

    window.addEventListener('keydown', handleKeyPress);

    return () => {
      window.removeEventListener('keydown', handleKeyPress);
    };
  }, [onRestart]);

  return (
    <div className="gameover-container">
      <div className="gameover-content">
        <h1 className="gameover-title">GAME OVER</h1>

        {isNewHighScore && (
          <div className="new-highscore-banner">
            <span className="trophy-emoji">🏆</span>
            <p>NOUVEAU RECORD !</p>
            <span className="trophy-emoji">🏆</span>
          </div>
        )}

        <div className="final-score">
          <h2>Votre Score</h2>
          <div className="score-big">{score}</div>
        </div>

        <div className="highscore-section">
          <p className="highscore-label">Meilleur Score</p>
          <p className="highscore-value">{highScore}</p>
        </div>

        <div className="gameover-message">
          {score === 0 && <p>Vous avez été très rapide ! 🐍</p>}
          {score > 0 && score < 10 && <p>Pas mal pour un début ! 👍</p>}
          {score >= 10 && score < 20 && <p>Belle performance ! 🎯</p>}
          {score >= 20 && score < 30 && <p>Excellent ! Vous maîtrisez le jeu ! ⭐</p>}
          {score >= 30 && <p>Incroyable ! Vous êtes un maître du Snake ! 🔥</p>}
        </div>

        <div className="gameover-buttons">
          <button className="gameover-button restart-button" onClick={onRestart}>
            Rejouer
          </button>
          <button className="gameover-button menu-button" onClick={onMenu}>
            Menu Principal
          </button>
        </div>

        <div className="gameover-hint">
          <p>Appuyez sur <strong>R</strong> pour recommencer rapidement</p>
        </div>
      </div>
    </div>
  );
}

export default GameOver;
