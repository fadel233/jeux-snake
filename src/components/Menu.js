// Composant Menu - Écran de démarrage du jeu
import React from 'react';

function Menu({ onStart, onQuit, highScore }) {
  return (
    <div className="menu-container">
      <div className="menu-content">
        <h1 className="game-title">
          <span className="snake-emoji">🐍</span>
          SNAKE GAME
        </h1>

        <div className="menu-info">
          <h2>Comment jouer</h2>
          <ul>
            <li>Utilisez les <strong>flèches du clavier</strong> pour diriger le serpent</li>
            <li>Mangez la nourriture 🍎 pour grandir et gagner des points</li>
            <li>Évitez les murs et votre propre corps</li>
            <li>Appuyez sur <strong>ESPACE</strong> pour mettre en pause</li>
            <li>Appuyez sur <strong>R</strong> après un Game Over pour recommencer</li>
          </ul>
        </div>

        {highScore > 0 && (
          <div className="high-score-display">
            <h3>Meilleur Score</h3>
            <div className="score-number">{highScore}</div>
          </div>
        )}

        <div className="menu-buttons">
          <button className="menu-button start-button" onClick={onStart}>
            Démarrer
          </button>
          <button className="menu-button quit-button" onClick={onQuit}>
            Quitter
          </button>
        </div>

        <div className="menu-footer">
          <p>La vitesse augmente tous les 5 points !</p>
        </div>
      </div>
    </div>
  );
}

export default Menu;
