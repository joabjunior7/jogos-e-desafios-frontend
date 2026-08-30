const dino = document.querySelector('.dino');
const background = document.querySelector('.background');
const gameContainer = document.querySelector('.game-container');
const scoreElement = document.getElementById('score');
const highScoreElement = document.getElementById('high-score');
const gameOverOverlay = document.getElementById('game-over-overlay');
const finalScoreElement = document.getElementById('final-score');
const restartBtn = document.getElementById('restart-btn');

let isJumping = false;
let isGameOver = false;
let position = 0;
let score = 0;
let highScore = localStorage.getItem('dino_high_score') || 0;
let scoreInterval;
let cactusTimeouts = [];
let activeIntervals = [];

if (highScoreElement) highScoreElement.innerText = highScore;

function handleKeyDown(event) {
  const code = event.code || event.key;
  if (code === 'Space' || code === ' ' || code === 'ArrowUp' || code === 'KeyW' || event.keyCode === 32 || event.keyCode === 38) {
    event.preventDefault();
    if (!isJumping && !isGameOver) {
      jump();
    }
  }
}

function handleTouch() {
  if (!isJumping && !isGameOver) {
    jump();
  }
}

function jump() {
  isJumping = true;

  const upInterval = setInterval(() => {
    if (position >= 150) {
      clearInterval(upInterval);

      const downInterval = setInterval(() => {
        if (position <= 0) {
          clearInterval(downInterval);
          position = 0;
          dino.style.bottom = '0px';
          isJumping = false;
        } else {
          position -= 15;
          dino.style.bottom = position + 'px';
        }
      }, 20);
      activeIntervals.push(downInterval);
    } else {
      position += 15;
      dino.style.bottom = position + 'px';
    }
  }, 20);
  activeIntervals.push(upInterval);
}

function createCactus() {
  if (isGameOver) return;

  const cactus = document.createElement('div');
  let cactusPosition = gameContainer.offsetWidth || 800;
  let randomTime = Math.random() * 4000 + 1500;

  cactus.classList.add('cactus');
  background.appendChild(cactus);
  cactus.style.left = cactusPosition + 'px';

  const leftTimer = setInterval(() => {
    if (isGameOver) {
      clearInterval(leftTimer);
      return;
    }

    if (cactusPosition < -60) {
      clearInterval(leftTimer);
      if (background.contains(cactus)) {
        background.removeChild(cactus);
      }
    } else if (cactusPosition > 20 && cactusPosition < 80 && position < 55) {
      // Colisão detectada
      clearInterval(leftTimer);
      triggerGameOver();
    } else {
      cactusPosition -= 10;
      cactus.style.left = cactusPosition + 'px';
    }
  }, 20);
  activeIntervals.push(leftTimer);

  const timeoutId = setTimeout(createCactus, randomTime);
  cactusTimeouts.push(timeoutId);
}

function startScore() {
  score = 0;
  scoreElement.innerText = score;
  scoreInterval = setInterval(() => {
    if (!isGameOver) {
      score += 1;
      scoreElement.innerText = score;
    }
  }, 100);
  activeIntervals.push(scoreInterval);
}

function triggerGameOver() {
  isGameOver = true;
  clearInterval(scoreInterval);

  if (score > highScore) {
    highScore = score;
    localStorage.setItem('dino_high_score', highScore);
    if (highScoreElement) highScoreElement.innerText = highScore;
  }

  if (finalScoreElement) finalScoreElement.innerText = score;
  if (gameOverOverlay) gameOverOverlay.classList.remove('hidden');
}

function restartGame() {
  // Limpar elementos e intervalos
  cactusTimeouts.forEach(clearTimeout);
  cactusTimeouts = [];
  activeIntervals.forEach(clearInterval);
  activeIntervals = [];

  const existingCactus = document.querySelectorAll('.cactus');
  existingCactus.forEach((c) => c.remove());

  position = 0;
  dino.style.bottom = '0px';
  isJumping = false;
  isGameOver = false;

  if (gameOverOverlay) gameOverOverlay.classList.add('hidden');

  startScore();
  createCactus();
}

// Inicialização
document.addEventListener('keydown', handleKeyDown);
gameContainer.addEventListener('click', handleTouch);
if (restartBtn) restartBtn.addEventListener('click', (e) => {
  e.stopPropagation();
  restartGame();
});

startScore();
createCactus();
