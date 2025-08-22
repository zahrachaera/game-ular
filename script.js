const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const scoreDisplay = document.getElementById('score');
const startButton = document.getElementById('startButton');

const gridSize = 20;
let snake = [];
let food = {};
let score = 0;
let dx = 0;
let dy = 0;
let gameInterval;
let isGameOver = true; // Set to true initially so the game doesn't start automatically

// Function to initialize or reset the game
function initGame() {
    isGameOver = false;
    score = 0;
    scoreDisplay.textContent = score;
    snake = [{ x: 10, y: 10 }];
    dx = 0;
    dy = 0;
    generateFood();
    if (gameInterval) clearInterval(gameInterval); // Clear any existing interval
    gameInterval = setInterval(gameLoop, 100);
    drawInitialScreen(); // Draw the initial game state
}

// Draw initial screen
function drawInitialScreen() {
    clearCanvas();
    drawSnake();
    drawFood();
}

// The main game loop
function gameLoop() {
    clearCanvas();
    moveSnake();
    if (checkCollision()) {
        gameOver();
        return;
    }
    drawFood();
    drawSnake();
}

// Clear the canvas
function clearCanvas() {
    ctx.fillStyle = 'black';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
}

// Draw the snake
function drawSnake() {
    snake.forEach(segment => {
        ctx.fillStyle = 'lime';
        ctx.fillRect(segment.x * gridSize, segment.y * gridSize, gridSize - 1, gridSize - 1);
    });
}

// Move the snake
function moveSnake() {
    const head = { x: snake[0].x + dx, y: snake[0].y + dy };
    snake.unshift(head);

    if (head.x === food.x && head.y === food.y) {
        score++;
        scoreDisplay.textContent = score;
        generateFood();
    } else {
        snake.pop();
    }
}

// Draw the food
function drawFood() {
    ctx.fillStyle = 'red';
    ctx.fillRect(food.x * gridSize, food.y * gridSize, gridSize - 1, gridSize - 1);
}

// Generate food at a random position
function generateFood() {
    food = {
        x: Math.floor(Math.random() * (canvas.width / gridSize)),
        y: Math.floor(Math.random() * (canvas.height / gridSize))
    };

    // Ensure food doesn't spawn on the snake
    snake.forEach(segment => {
        if (food.x === segment.x && food.y === segment.y) {
            generateFood();
        }
    });
}

// Check for collisions
function checkCollision() {
    const head = snake[0];
    if (head.x < 0 || head.x >= canvas.width / gridSize || head.y < 0 || head.y >= canvas.height / gridSize) {
        return true;
    }

    for (let i = 1; i < snake.length; i++) {
        if (head.x === snake[i].x && head.y === snake[i].y) {
            return true;
        }
    }
    return false;
}

// Game Over state
function gameOver() {
    isGameOver = true;
    clearInterval(gameInterval);
    ctx.font = '40px Arial';
    ctx.fillStyle = 'white';
    ctx.textAlign = 'center';
    ctx.fillText('Game Over', canvas.width / 2, canvas.height / 2);
}

// Event listener for arrow keys
document.addEventListener('keydown', e => {
    if (isGameOver) return; // Prevent movement if game is over
    switch (e.key) {
        case 'ArrowUp':
            if (dy !== 1) { dx = 0; dy = -1; }
            break;
        case 'ArrowDown':
            if (dy !== -1) { dx = 0; dy = 1; }
            break;
        case 'ArrowLeft':
            if (dx !== 1) { dx = -1; dy = 0; }
            break;
        case 'ArrowRight':
            if (dx !== -1) { dx = 1; dy = 0; }
            break;
    }
});

// Event listener for the start button
startButton.addEventListener('click', () => {
    initGame();
});

// Initial message before the game starts
function showStartScreen() {
    clearCanvas();
    ctx.font = '30px Arial';
    ctx.fillStyle = 'white';
    ctx.textAlign = 'center';
    ctx.fillText('Tekan "Mulai" untuk bermain', canvas.width / 2, canvas.height / 2);
}

showStartScreen();