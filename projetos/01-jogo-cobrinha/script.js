const canvas = document.getElementById("snake");
const context = canvas.getContext("2d");
const scoreElement = document.getElementById("score");

const box = 32;
let snake = [];
let direction = "right";
let score = 0;
let jogo;

function initGame() {
    snake = [];
    snake[0] = {
        x: 8 * box,
        y: 8 * box
    };
    direction = "right";
    score = 0;
    if (scoreElement) scoreElement.innerText = score;
    spawnFood();
}

let food = {};

function spawnFood() {
    food = {
        x: Math.floor(Math.random() * 15 + 1) * box,
        y: Math.floor(Math.random() * 15 + 1) * box
    };
}

function criarBG() {
    context.fillStyle = "#1e293b";
    context.fillRect(0, 0, 16 * box, 16 * box);
    
    // Grade sutil no fundo
    context.strokeStyle = "#334155";
    context.lineWidth = 0.5;
    for (let i = 0; i <= 16; i++) {
        context.beginPath();
        context.moveTo(i * box, 0);
        context.lineTo(i * box, 16 * box);
        context.stroke();

        context.beginPath();
        context.moveTo(0, i * box);
        context.lineTo(16 * box, i * box);
        context.stroke();
    }
}

function criarCobrinha() {
    for (let i = 0; i < snake.length; i++) {
        context.fillStyle = i === 0 ? "#10b981" : "#34d399";
        context.fillRect(snake[i].x + 1, snake[i].y + 1, box - 2, box - 2);
    }
}

function drawFood() {
    context.fillStyle = "#ef4444";
    context.beginPath();
    context.arc(food.x + box / 2, food.y + box / 2, box / 2 - 3, 0, Math.PI * 2);
    context.fill();
}

document.addEventListener('keydown', update);

function update(event) {
    const key = event.key || event.keyCode;

    if ((key === "ArrowLeft" || key === "a" || key === "A" || key === 37) && direction !== "right") {
        direction = "left";
    } else if ((key === "ArrowUp" || key === "w" || key === "W" || key === 38) && direction !== "down") {
        direction = "up";
    } else if ((key === "ArrowRight" || key === "d" || key === "D" || key === 39) && direction !== "left") {
        direction = "right";
    } else if ((key === "ArrowDown" || key === "s" || key === "S" || key === 40) && direction !== "up") {
        direction = "down";
    }
}

function iniciarJogo() {
    // Atravessar paredes
    if (snake[0].x > 15 * box && direction === "right") snake[0].x = 0;
    if (snake[0].x < 0 && direction === "left") snake[0].x = 15 * box;
    if (snake[0].y > 15 * box && direction === "down") snake[0].y = 0;
    if (snake[0].y < 0 && direction === "up") snake[0].y = 15 * box;

    // Colisão com o próprio corpo
    for (let i = 1; i < snake.length; i++) {
        if (snake[0].x === snake[i].x && snake[0].y === snake[i].y) {
            clearInterval(jogo);
            setTimeout(() => {
                alert(`Game Over! Sua pontuação final: ${score}`);
                initGame();
                jogo = setInterval(iniciarJogo, 100);
            }, 50);
            return;
        }
    }

    criarBG();
    drawFood();
    criarCobrinha();

    let snakeX = snake[0].x;
    let snakeY = snake[0].y;

    if (direction === "right") snakeX += box;
    if (direction === "left") snakeX -= box;
    if (direction === "up") snakeY -= box;
    if (direction === "down") snakeY += box;

    // Comer a comida
    if (snakeX !== food.x || snakeY !== food.y) {
        snake.pop();
    } else {
        score += 10;
        if (scoreElement) scoreElement.innerText = score;
        spawnFood();
    }

    const newHead = {
        x: snakeX,
        y: snakeY
    };

    snake.unshift(newHead);
}

initGame();
jogo = setInterval(iniciarJogo, 100);
