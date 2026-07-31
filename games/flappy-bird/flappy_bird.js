// Flappy Bird Game
const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const scoreDisplay = document.getElementById('score');
const gameOverScreen = document.getElementById('gameOverScreen');
const finalScoreDisplay = document.getElementById('finalScore');

// Game variables
let gameRunning = true;
let score = 0;

// Bird object
const bird = {
  x: 50,
  y: 150,
  width: 30,
  height: 30,
  velocity: 0,
  gravity: 0.6,
  jumpPower: -12,
  color: '#FFD700'
};

// Pipe variables
const pipes = [];
const pipeWidth = 60;
const pipeGap = 120;
const pipeSpeed = 4;
let pipeCounter = 0;

// Game constants
const groundHeight = 50;

// Event listeners
document.addEventListener('keydown', (e) => {
  if (e.code === 'Space' && gameRunning) {
    bird.velocity = bird.jumpPower;
  }
});

canvas.addEventListener('click', () => {
  if (gameRunning) {
    bird.velocity = bird.jumpPower;
  }
});

// Draw bird
function drawBird() {
  ctx.fillStyle = bird.color;
  ctx.fillRect(bird.x, bird.y, bird.width, bird.height);
  
  // Draw eye
  ctx.fillStyle = 'white';
  ctx.fillRect(bird.x + 20, bird.y + 8, 8, 8);
  ctx.fillStyle = 'black';
  ctx.fillRect(bird.x + 22, bird.y + 10, 4, 4);
}

// Draw pipes
function drawPipes() {
  ctx.fillStyle = '#228B22';
  
  pipes.forEach((pipe) => {
    // Top pipe
    ctx.fillRect(pipe.x, 0, pipeWidth, pipe.topHeight);
    
    // Bottom pipe
    ctx.fillRect(pipe.x, pipe.topHeight + pipeGap, pipeWidth, canvas.height - groundHeight - pipe.topHeight - pipeGap);
  });
}

// Draw ground
function drawGround() {
  ctx.fillStyle = '#8B7355';
  ctx.fillRect(0, canvas.height - groundHeight, canvas.width, groundHeight);
  
  // Draw grass
  ctx.fillStyle = '#228B22';
  ctx.fillRect(0, canvas.height - groundHeight, canvas.width, 5);
}

// Draw background
function drawBackground() {
  ctx.fillStyle = '#87CEEB';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
}

// Update bird position
function updateBird() {
  bird.velocity += bird.gravity;
  bird.y += bird.velocity;
  
  // Check collision with ground
  if (bird.y + bird.height >= canvas.height - groundHeight) {
    endGame();
  }
  
  // Check collision with ceiling
  if (bird.y <= 0) {
    endGame();
  }
}

// Update pipes
function updatePipes() {
  pipeCounter++;
  
  // Add new pipe
  if (pipeCounter > 90) {
    const topHeight = Math.random() * (canvas.height - groundHeight - pipeGap - 50) + 30;
    pipes.push({
      x: canvas.width,
      topHeight: topHeight,
      scored: false
    });
    pipeCounter = 0;
  }
  
  // Move pipes
  for (let i = pipes.length - 1; i >= 0; i--) {
    pipes[i].x -= pipeSpeed;
    
    // Check if bird passed pipe
    if (!pipes[i].scored && pipes[i].x + pipeWidth < bird.x) {
      pipes[i].scored = true;
      score++;
      scoreDisplay.textContent = score;
    }
    
    // Remove pipe if off screen
    if (pipes[i].x + pipeWidth < 0) {
      pipes.splice(i, 1);
    }
  }
}

// Check collision with pipes
function checkCollisions() {
  pipes.forEach((pipe) => {
    // Check if bird is in pipe's x range
    if (bird.x + bird.width > pipe.x && bird.x < pipe.x + pipeWidth) {
      // Check collision with top pipe
      if (bird.y < pipe.topHeight) {
        endGame();
      }
      // Check collision with bottom pipe
      if (bird.y + bird.height > pipe.topHeight + pipeGap) {
        endGame();
      }
    }
  });
}

// End game
function endGame() {
  gameRunning = false;
  finalScoreDisplay.textContent = score;
  gameOverScreen.classList.add('show');
}

// Game loop
function gameLoop() {
  drawBackground();
  
  if (gameRunning) {
    updateBird();
    updatePipes();
    checkCollisions();
  }
  
  drawPipes();
  drawGround();
  drawBird();
  
  requestAnimationFrame(gameLoop);
}

// Start game
gameLoop();
