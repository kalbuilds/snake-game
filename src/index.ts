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

function drawSnake(): void {

    if (!gameBoard) {
        throw new Error("Game board not found!");
    }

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
}

drawSnake();