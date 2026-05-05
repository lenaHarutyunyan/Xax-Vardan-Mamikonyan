const gameContainer = document.getElementById("game-container");
const startMenu = document.getElementById("start-menu");
const form = document.getElementById("cards-count-options");
const playBoard = document.getElementById("play-board");
const playBoardInner = document.getElementById("play-board-inner");
const startBtn = document.getElementById("start-btn");
const allTime = document.getElementById("all-time");
const modal = document.getElementById("modal");
const modalInner = document.getElementById("modal-inner");
const restartBtn = document.getElementById("restart-btn");

const sizes = [
    { id: 0, row: 5, col: 3 },
    { id: 1, row: 4, col: 6 },
    { id: 2, row: 3, col: 3 }
];

let heroIndex = null;
let elephants = [];
let cells = [];
let startTime = 0;
let gridRow = null;

let gridCol = null;

startBtn.disabled = true;
const fragBtns = document.createDocumentFragment();

sizes.forEach(size => {

    const inp = document.createElement("input");
    inp.type = "radio";
    inp.id = `size-${size.id}`;
    inp.name = "grid-size";
    inp.value = `${size.row},${size.col}`
    console.log(inp.value);
    

    let radioLabel = document.createElement("label");
    radioLabel.setAttribute("for", inp.id);
    radioLabel.textContent = `${size.col} x ${size.row} `;

    function updateGridSize(){

        const formData = new FormData(form);
        const selectedValue = formData.get("grid-size");
        
        if (!selectedValue) return;

        const [row, col] = selectedValue.split(",").map(Number);
        gridRow = row;
        gridCol = col;

        startBtn.disabled = false;
    };
    inp.addEventListener("change", updateGridSize);

    fragBtns.appendChild(inp);
    fragBtns.appendChild(radioLabel);
});

form.appendChild(fragBtns);

function getRandomNumber() {
    return Math.floor(Math.random() * cells.length)
}

startBtn.addEventListener("click", () => {
    clear();

    startMenu.classList.add("hidden");
    playBoard.className = "flex flex-col items-center gap-2 w-full h-full";
    playBoard.classList.remove("hidden");

    startTime = Date.now();

    playBoardInner.className = "grid w-[500px] h-[500px] m-auto gap-[2px]";
    playBoardInner.style.gridTemplateColumns = `repeat(${gridCol}, 1fr)`;
    playBoardInner.style.gridTemplateRows = `repeat(${gridRow}, 1fr)`;

    const cellsCount = gridRow * gridCol;
    const cellsFrag = document.createDocumentFragment();

    for (let i = 0; i < cellsCount; i++) {
        const cell = document.createElement("div");
        cell.className = "bg-gray-400 flex justify-center items-center text-gray-900 text-2xl rounded cursor-pointer";
        cells.push(cell);
        cellsFrag.appendChild(cell);
    }

    heroIndex = getRandomNumber();
    cells[heroIndex].textContent = "🧔🏻";

    let objectPercent = cells.length / 5;

    for (let i = 0; i < objectPercent; i++) {
        let elemPosition;

        do {
            elemPosition = getRandomNumber();
        } while (elemPosition === heroIndex || elephants.includes(elemPosition));

        elephants.push(elemPosition);
        cells[elemPosition].textContent = "🐘";
    }

    playBoardInner.appendChild(cellsFrag);

    document.addEventListener("keydown", moveHero);
});

function moveHero(e) {
    let row = Math.floor(heroIndex / gridCol);
    let col = heroIndex % gridCol;

    switch (e.key) {
        case "ArrowUp":
            row--;
            break;
        case "ArrowDown":
            row++;
            break;
        case "ArrowLeft":
            col--;
            break;
        case "ArrowRight":
            col++;
            break;
        default: return;
    }

    if (row < 0 || row >= gridRow || col < 0 || col >= gridCol) return;

    const newIndex = row * gridCol + col;

    cells[heroIndex].textContent = "";
    heroIndex = newIndex;

    if (elephants.includes(newIndex)) {
        elephants = elephants.filter(e => e !== newIndex);

        if (elephants.length === 0) {
            allTime.textContent = ((Date.now() - startTime) / 1000);
            modal.classList.remove("hidden");
            document.removeEventListener("keydown", moveHero);
        }
    }

    cells[heroIndex].textContent = "🧔🏻";
}

function clear() {
    playBoardInner.innerHTML = "";
    elephants = [];
    cells = [];
}

restartBtn.addEventListener("click", () => {
    clear();
    gridRow = null;
    startBtn.disabled = true;
    gridCol = null;
    modal.classList.add("hidden");
    startMenu.classList.remove("hidden");
    playBoard.classList.add("hidden");

});
