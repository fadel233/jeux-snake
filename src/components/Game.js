// Composant Game - Logique complète du jeu Snake
import React, { useState, useEffect, useRef, useCallback } from 'react';

// Constantes du jeu
const GRID_SIZE = 20;
const CELL_SIZE = 30;
const CANVAS_SIZE = GRID_SIZE * CELL_SIZE;
const INITIAL_SPEED = 150;
const SPEED_INCREMENT = 10;

// Directions
const DIRECTIONS = {
  UP: { x: 0, y: -1 },
  DOWN: { x: 0, y: 1 },
  LEFT: { x: -1, y: 0 },
  RIGHT: { x: 1, y: 0 }
};

function Game({ onGameOver }) {
  // États du jeu
  const [snake, setSnake] = useState([{ x: 10, y: 10 }]);
  const [direction, setDirection] = useState(DIRECTIONS.RIGHT);
  const [food, setFood] = useState({ x: 15, y: 15 });
  const [score, setScore] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [gameSpeed, setGameSpeed] = useState(INITIAL_SPEED);

  // Références pour éviter les problèmes de closure
  const snakeRef = useRef(snake);
  const directionRef = useRef(direction);
  const isPausedRef = useRef(isPaused);
  const canvasRef = useRef(null);
  const gameLoopRef = useRef(null);

  // Mettre à jour les refs quand les états changent
  useEffect(() => {
    snakeRef.current = snake;
  }, [snake]);

  useEffect(() => {
    directionRef.current = direction;
  }, [direction]);

  useEffect(() => {
    isPausedRef.current = isPaused;
  }, [isPaused]);

  // Fonction pour générer une position aléatoire pour la nourriture
  const generateFood = useCallback(() => {
    let newFood;
    let isOnSnake;

    do {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE)
      };

      // Vérifier que la nourriture n'est pas sur le serpent
      isOnSnake = snakeRef.current.some(
        segment => segment.x === newFood.x && segment.y === newFood.y
      );
    } while (isOnSnake);

    return newFood;
  }, []);

  // Fonction pour vérifier les collisions
  const checkCollision = useCallback((head) => {
    // Collision avec les murs
    if (head.x < 0 || head.x >= GRID_SIZE || head.y < 0 || head.y >= GRID_SIZE) {
      return true;
    }

    // Collision avec le corps du serpent
    for (let i = 1; i < snakeRef.current.length; i++) {
      if (head.x === snakeRef.current[i].x && head.y === snakeRef.current[i].y) {
        return true;
      }
    }

    return false;
  }, []);

  // Boucle principale du jeu
  const gameLoop = useCallback(() => {
    if (isPausedRef.current) return;

    const currentSnake = [...snakeRef.current];
    const currentDirection = directionRef.current;

    // Calculer la nouvelle position de la tête
    const head = {
      x: currentSnake[0].x + currentDirection.x,
      y: currentSnake[0].y + currentDirection.y
    };

    // Vérifier les collisions
    if (checkCollision(head)) {
      clearInterval(gameLoopRef.current);
      onGameOver(score);
      return;
    }

    // Ajouter la nouvelle tête
    const newSnake = [head, ...currentSnake];

    // Vérifier si le serpent a mangé la nourriture
    if (head.x === food.x && head.y === food.y) {
      const newScore = score + 1;
      setScore(newScore);
      setFood(generateFood());

      // Augmenter la vitesse tous les 5 points
      if (newScore % 5 === 0 && gameSpeed > 50) {
        const newSpeed = gameSpeed - SPEED_INCREMENT;
        setGameSpeed(newSpeed);
        clearInterval(gameLoopRef.current);
        gameLoopRef.current = setInterval(gameLoop, newSpeed);
      }
    } else {
      // Retirer la queue si pas de nourriture mangée
      newSnake.pop();
    }

    setSnake(newSnake);
  }, [score, food, gameSpeed, checkCollision, generateFood, onGameOver]);

  // Gestion des touches du clavier
  const handleKeyPress = useCallback((e) => {
    const currentDirection = directionRef.current;

    switch (e.key) {
      case 'ArrowUp':
        // Empêcher le demi-tour
        if (currentDirection !== DIRECTIONS.DOWN) {
          setDirection(DIRECTIONS.UP);
        }
        e.preventDefault();
        break;
      case 'ArrowDown':
        if (currentDirection !== DIRECTIONS.UP) {
          setDirection(DIRECTIONS.DOWN);
        }
        e.preventDefault();
        break;
      case 'ArrowLeft':
        if (currentDirection !== DIRECTIONS.RIGHT) {
          setDirection(DIRECTIONS.LEFT);
        }
        e.preventDefault();
        break;
      case 'ArrowRight':
        if (currentDirection !== DIRECTIONS.LEFT) {
          setDirection(DIRECTIONS.RIGHT);
        }
        e.preventDefault();
        break;
      case ' ':
        setIsPaused(prev => !prev);
        e.preventDefault();
        break;
      default:
        break;
    }
  }, []);

  // Fonction de rendu sur le canvas
  const draw = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');

    // Effacer le canvas
    ctx.fillStyle = '#000000';
    ctx.fillRect(0, 0, CANVAS_SIZE, CANVAS_SIZE);

    // Dessiner la grille (lignes subtiles)
    ctx.strokeStyle = '#1a1a1a';
    ctx.lineWidth = 1;
    for (let i = 0; i <= GRID_SIZE; i++) {
      ctx.beginPath();
      ctx.moveTo(i * CELL_SIZE, 0);
      ctx.lineTo(i * CELL_SIZE, CANVAS_SIZE);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(0, i * CELL_SIZE);
      ctx.lineTo(CANVAS_SIZE, i * CELL_SIZE);
      ctx.stroke();
    }

    // Dessiner le serpent
    snake.forEach((segment, index) => {
      if (index === 0) {
        // Tête du serpent (plus claire)
        ctx.fillStyle = '#00ff00';
      } else {
        // Corps du serpent (dégradé)
        const opacity = 1 - (index / snake.length) * 0.5;
        ctx.fillStyle = `rgba(0, 255, 0, ${opacity})`;
      }

      ctx.fillRect(
        segment.x * CELL_SIZE + 1,
        segment.y * CELL_SIZE + 1,
        CELL_SIZE - 2,
        CELL_SIZE - 2
      );

      // Yeux pour la tête
      if (index === 0) {
        ctx.fillStyle = '#000000';
        const eyeSize = 4;
        const eyeOffset = 8;

        if (direction === DIRECTIONS.RIGHT || direction === DIRECTIONS.LEFT) {
          const eyeX = direction === DIRECTIONS.RIGHT
            ? segment.x * CELL_SIZE + CELL_SIZE - eyeOffset
            : segment.x * CELL_SIZE + eyeOffset - eyeSize;

          ctx.fillRect(eyeX, segment.y * CELL_SIZE + 8, eyeSize, eyeSize);
          ctx.fillRect(eyeX, segment.y * CELL_SIZE + 18, eyeSize, eyeSize);
        } else {
          const eyeY = direction === DIRECTIONS.DOWN
            ? segment.y * CELL_SIZE + CELL_SIZE - eyeOffset
            : segment.y * CELL_SIZE + eyeOffset - eyeSize;

          ctx.fillRect(segment.x * CELL_SIZE + 8, eyeY, eyeSize, eyeSize);
          ctx.fillRect(segment.x * CELL_SIZE + 18, eyeY, eyeSize, eyeSize);
        }
      }
    });

    // Dessiner la nourriture
    ctx.fillStyle = '#ff0000';
    ctx.beginPath();
    ctx.arc(
      food.x * CELL_SIZE + CELL_SIZE / 2,
      food.y * CELL_SIZE + CELL_SIZE / 2,
      CELL_SIZE / 2 - 2,
      0,
      2 * Math.PI
    );
    ctx.fill();
  }, [snake, food, direction]);

  // Initialisation du jeu
  useEffect(() => {
    // Ajouter l'écouteur de touches
    window.addEventListener('keydown', handleKeyPress);

    // Démarrer la boucle de jeu
    gameLoopRef.current = setInterval(gameLoop, gameSpeed);

    return () => {
      window.removeEventListener('keydown', handleKeyPress);
      if (gameLoopRef.current) {
        clearInterval(gameLoopRef.current);
      }
    };
  }, [handleKeyPress, gameLoop, gameSpeed]);

  // Redessiner à chaque changement
  useEffect(() => {
    draw();
  }, [draw]);

  return (
    <div className="game-container">
      <div className="game-header">
        <div className="score-display">
          <span className="score-label">Score:</span>
          <span className="score-value">{score}</span>
        </div>
        <div className="speed-display">
          <span className="speed-label">Vitesse:</span>
          <span className="speed-value">
            {Math.floor((INITIAL_SPEED - gameSpeed) / SPEED_INCREMENT) + 1}
          </span>
        </div>
      </div>

      <div className="canvas-wrapper">
        <canvas
          ref={canvasRef}
          width={CANVAS_SIZE}
          height={CANVAS_SIZE}
          className="game-canvas"
        />
        {isPaused && (
          <div className="pause-overlay">
            <h2>PAUSE</h2>
            <p>Appuyez sur ESPACE pour reprendre</p>
          </div>
        )}
      </div>

      <div className="game-footer">
        <p className="controls-hint">
          ⬆️ ⬇️ ⬅️ ➡️ Flèches | ESPACE Pause
        </p>
      </div>
    </div>
  );
}

export default Game;
