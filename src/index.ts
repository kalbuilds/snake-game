const gameBoard = document.getElementById("game-board");
if(!gameBoard){
    throw new Error ("Game board not found")
}

for(let i=0; i < 400; i++){
    const cell = document.createElement("div");
    cell.classList.add("cell");
    gameBoard.appendChild(cell)

}