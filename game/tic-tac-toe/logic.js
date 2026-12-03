const cells = Array.from(document.querySelectorAll(".cell"));
const status = document.getElementById("status");
const restartButton = document.getElementById("restart");
const winningLines = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];

let currentPlayer = "X";
let gameOver = false;

function getWinningLine() {
    return winningLines.find(([first, second, third]) => {
        const mark = cells[first].textContent;
        return mark && mark === cells[second].textContent && mark === cells[third].textContent;
    });
}

function playTurn(event) {
    const cell = event.currentTarget;
    if (gameOver || cell.textContent) {
        return;
    }

    cell.textContent = currentPlayer;
    cell.dataset.mark = currentPlayer;
    cell.setAttribute("aria-label", `Клетка: ${currentPlayer}`);
    cell.disabled = true;

    const winningLine = getWinningLine();
    if (winningLine) {
        gameOver = true;
        winningLine.forEach(index => cells[index].classList.add("winning"));
        status.textContent = `Победил игрок ${currentPlayer}!`;
        cells.forEach(boardCell => {
            boardCell.disabled = true;
        });
        return;
    }

    if (cells.every(boardCell => boardCell.textContent)) {
        gameOver = true;
        status.textContent = "Ничья!";
        return;
    }

    currentPlayer = currentPlayer === "X" ? "O" : "X";
    status.textContent = `Ход игрока ${currentPlayer}`;
}

function restartGame() {
    currentPlayer = "X";
    gameOver = false;
    status.textContent = "Ход игрока X";

    cells.forEach((cell, index) => {
        cell.textContent = "";
        delete cell.dataset.mark;
        cell.disabled = false;
        cell.classList.remove("winning");
        cell.setAttribute("aria-label", `Клетка ${index + 1}`);
    });
}

cells.forEach(cell => cell.addEventListener("click", playTurn));
restartButton.addEventListener("click", restartGame);
