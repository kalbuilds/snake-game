const gameBoard = document.getElementById("game-board");
if(!gameBoard){
    throw new Error ("Game board not found")
}

for(let i=0; i < 400; i++){
    const cell = document.createElement("div");
    cell.classList.add("cell");
    gameBoard.appendChild(cell)

}

interface Position {
    x: number;
    y: number;
}

const snake: Position[] = [
    { x: 10, y: 5 },
    { x: 9, y: 5 },
    { x: 8, y: 5 }
];

let food: Position = {
    x: 15,
    y: 10
};

type Direction = "up" | "down" | "left" | "right";

let direction: Direction = "right";

function moveSnake(): void {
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

    snake.unshift(head);
    snake.pop();

    drawSnake();
}
function handleKeyPress(event: KeyboardEvent): void {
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

document.addEventListener("keydown", handleKeyPress);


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

setInterval(moveSnake, 200);

drawSnake();