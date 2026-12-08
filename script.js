
const board = document.getElementById("board");
const movesDisplay = document.getElementById("moves");
const timerDisplay = document.getElementById("timer");
const message = document.getElementById("message");

let numbers = [];
let moves = 0;
let seconds = 0;
let timerInterval = null;

function renderBoard() {
    board.innerHTML = "";

    numbers.forEach((number, index) => {
        const tile = document.createElement("div");

        tile.classList.add("tile");

        if (number === 0) {
            tile.classList.add("empty");
        } else {
            tile.textContent = number;
            tile.addEventListener("click", () => moveTile(index));
        }

        board.appendChild(tile);
    });
}

function moveTile(index) {
    const emptyIndex = numbers.indexOf(0);

    const row = Math.floor(index / 4);
    const emptyRow = Math.floor(emptyIndex / 4);

    const col = index % 4;
    const emptyCol = emptyIndex % 4;

    const isAdjacent =
        (Math.abs(row - emptyRow) === 1 && col === emptyCol) ||
        (Math.abs(col - emptyCol) === 1 && row === emptyRow);

    if (!isAdjacent) return;

    [numbers[index], numbers[emptyIndex]] =
    [numbers[emptyIndex], numbers[index]];

    moves++;
    movesDisplay.textContent = moves;

    startTimer();
    renderBoard();
    checkWin();
}

function startTimer() {
    if (timerInterval) return;

    timerInterval = setInterval(() => {
        seconds++;

        const min = String(Math.floor(seconds / 60)).padStart(2, "0");
        const sec = String(seconds % 60).padStart(2, "0");

        timerDisplay.textContent = `${min}:${sec}`;
    }, 1000);
}

function shuffleBoard() {
    numbers = Array.from({length: 15}, (_, i) => i + 1);
    numbers.push(0);

    // Shuffle using legal moves to ensure solvability
    let previousEmpty = -1;

    for (let i = 0; i < 300; i++) {
        const empty = numbers.indexOf(0);
        const neighbors = [];

        if (empty >= 4) neighbors.push(empty - 4);
        if (empty < 12) neighbors.push(empty + 4);
        if (empty % 4 !== 0) neighbors.push(empty - 1);
        if (empty % 4 !== 3) neighbors.push(empty + 1);

        const choices = neighbors.filter(n => n !== previousEmpty);
        const next = choices[Math.floor(Math.random() * choices.length)];

        [numbers[empty], numbers[next]] =
        [numbers[next], numbers[empty]];

        previousEmpty = empty;
    }

    resetStats();
    renderBoard();
}

function resetStats() {
    moves = 0;
    seconds = 0;

    movesDisplay.textContent = "0";
    timerDisplay.textContent = "00:00";
    message.textContent = "";

    clearInterval(timerInterval);
    timerInterval = null;
}

function resetGame() {
    shuffleBoard();
}

function checkWin() {
    const won = numbers.every((num, index) =>
        num === (index === 15 ? 0 : index + 1)
    );

    if (won) {
        clearInterval(timerInterval);
        timerInterval = null;
        message.textContent = "🎉 Congratulations! You Won!";
    }
}

shuffleBoard();
