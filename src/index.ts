const gameBoard = document.getElementById("game-board");
const scoreElement = document.getElementById("score");

const gameOverElement = document.getElementById("game-over");
const finalScoreElement = document.getElementById("final-score");
const scoreDiv = document.querySelector(".score");

const restartBtn = document.getElementById("restartBtn");
const pauseMessage = document.getElementById("pause-message");
const bestScoreElement = document.getElementById("best-score");

let bestScore = Number(localStorage.getItem("bestScore")) || 0;

let score = 0;
let gameInterval: number;
let isPaused = false;

let direction: Direction = "right";
let gameOver = false;
interface Position {
    x: number;
    y: number;
}

const snake: Position[] = [
    { x: 10, y: 5 },
    { x: 9, y: 5 },
    { x: 8, y: 5 },
];

let food: Position = {
    x: 15,
    y: 5,
};

type Direction = "up" | "down" | "left" | "right";

document.addEventListener("keydown", handleKeyPress);

if (!gameBoard) {
    throw new Error("Game board not found");
}

if (restartBtn) {
    restartBtn.addEventListener("click", handleRestart);
}

for (let i = 0; i < 400; i++) {
    const cell = document.createElement("div");
    cell.classList.add("cell");
    gameBoard.appendChild(cell);
}

function updateBestScore(): void {
    if (score > bestScore) {
        bestScore = score;

        localStorage.setItem("bestScore", bestScore.toString());
    }

    if (!bestScoreElement) {
        return;
    }

    bestScoreElement.textContent = bestScore.toString();
}

function startGameTimer(): void {
    clearInterval(gameInterval);

    const speed = Math.max(80, 200 - Math.floor(score / 50) * 20);

    gameInterval = window.setInterval(moveSnake, speed);
}

function updatePauseDisplay(): void {
    if (!pauseMessage) {
        return;
    }

    if (isPaused) {
        pauseMessage.classList.remove("hidden");
    } else {
        pauseMessage.classList.add("hidden");
    }
}

function handleRestart(): void {
    snake.splice(
        0,
        snake.length,
        { x: 10, y: 5 },
        { x: 9, y: 5 },
        { x: 8, y: 5 },
    );

    direction = "right";

    score = 0;

    if (scoreDiv) {
        scoreDiv.classList.remove("hidden");
    }

    if (scoreElement) {
        scoreElement.textContent = "0";
    }

    generateFood();

    if (gameOverElement) {
        gameOverElement.classList.add("hidden");
    }
    gameOver = false;
    isPaused = false;

    updatePauseDisplay();
    drawSnake();
    startGameTimer();
    updateBestScore();
}

function showGameOver(): void {
    if (!gameOverElement || !finalScoreElement || !scoreDiv) {
        return;
    }

    gameOverElement.classList.remove("hidden");
    scoreDiv.classList.add("hidden");
    finalScoreElement.textContent = score.toString();

    updateBestScore();
}

function updateScore(): void {
    score += 1;
    if (!scoreElement) {
        throw new Error("Score element not found");
    }
    scoreElement.textContent = score.toString();

    updateBestScore();
    startGameTimer();
}

function moveSnake(): void {
    if (gameOver || isPaused) {
        return;
    }

    const currentHead = snake[0];

    if (!currentHead) {
        return;
    }

    const head: Position = { ...currentHead };

    if (direction === "right") {
        head.x++;
    } else if (direction === "left") {
        head.x--;
    } else if (direction === "up") {
        head.y--;
    } else if (direction === "down") {
        head.y++;
    }

    if (head.x < 0 || head.x >= 20 || head.y < 0 || head.y >= 20) {
        gameOver = true;
        showGameOver();
        return;
    }

    const willEat = head.x === food.x && head.y === food.y;
    const bodyToCheck = willEat ? snake : snake.slice(0, -1);

    const hitBody = bodyToCheck.some(
        (segment) => segment.x === head.x && segment.y === head.y,
    );

    if (hitBody) {
        gameOver = true;
        showGameOver();
        return;
    }

    snake.unshift(head);

    if (willEat) {
        updateScore();
        generateFood();
    } else {
        snake.pop();
    }

    drawSnake();
}

function handleKeyPress(event: KeyboardEvent): void {
    if (event.code === "Space") {
        if (!gameOver) {
            isPaused = !isPaused;

            if (isPaused) {
                clearInterval(gameInterval);
            } else {
                startGameTimer();
            }

            updatePauseDisplay();
        }

        return;
    }
    if (event.key === "ArrowUp" && direction !== "down") {
        direction = "up";
    } else if (event.key === "ArrowDown" && direction !== "up") {
        direction = "down";
    } else if (event.key === "ArrowLeft" && direction !== "right") {
        direction = "left";
    } else if (event.key === "ArrowRight" && direction !== "left") {
        direction = "right";
    }
}

function drawSnake(): void {
    if (!gameBoard) {
        throw new Error("Game board not found!");
    }
    Array.from(gameBoard.children).forEach((cell) => {
        cell.classList.remove("snake-head", "snake-body", "food");
    });

    snake.forEach((segment, index) => {
        const cellIndex = segment.y * 20 + segment.x;

        const cell = gameBoard.children[cellIndex];

        if (cell instanceof HTMLElement) {
            if (index === 0) {
                cell.classList.add("snake-head");
            } else {
                cell.classList.add("snake-body");
            }
        }
    });

    const foodIndex = food.y * 20 + food.x;
    const foodCell = gameBoard.children[foodIndex];

    if (foodCell instanceof HTMLElement) {
        foodCell.classList.add("food");
    }
}

function generateFood(): void {
    let newFood: Position;

    do {
        newFood = {
            x: Math.floor(Math.random() * 20),
            y: Math.floor(Math.random() * 20),
        };
    } while (
        snake.some((segment) => segment.x === newFood.x && segment.y === newFood.y)
    );

    food = newFood;

    console.log("New food generated:", food.x, food.y);
}

startGameTimer();

drawSnake();

updateBestScore();
