let board = [];
let current = "X";
let grid = 3;
let playerSymbol = "X";
let mode = "pvp"; // ✅ FIXED: important

// 🟢 START SCREEN → SETUP SCREEN
function goSetup() {
  document.getElementById("home").classList.add("hidden");
  document.getElementById("setup").classList.remove("hidden");
}

// 🟢 START GAME
function startGame() {
  grid = parseInt(document.getElementById("grid").value);
  playerSymbol = document.getElementById("symbol").value;
  mode = document.getElementById("mode").value; // ✅ FIXED

  board = Array(grid * grid).fill("");
  current = "X";

  document.getElementById("setup").classList.add("hidden");
  document.getElementById("game").classList.remove("hidden");

  createBoard();
  updateTurn();
}

// 🟢 CREATE BOARD
function createBoard() {
  const b = document.getElementById("board");
  b.innerHTML = "";
  b.style.gridTemplateColumns = `repeat(${grid}, 80px)`;

  board.forEach((_, i) => {
    const c = document.createElement("div");
    c.classList.add("cell");
    c.onclick = () => move(i);
    b.appendChild(c);
  });
}

// 🟢 PLAYER MOVE
function move(i) {
  if (board[i] !== "") return;

  board[i] = current;
  render();

  if (checkWin(current)) {
    showResult(current + " Wins!");
    return;
  }

  if (!board.includes("")) {
    showResult("Draw!");
    return;
  }

  current = current === "X" ? "O" : "X";
  updateTurn();

  // 🤖 COMPUTER MOVE TRIGGER
  if (mode === "pvc" && current !== playerSymbol) {
    setTimeout(computerMove, 400);
  }
}

// 🟢 COMPUTER MOVE
function computerMove() {
  let empty = [];

  board.forEach((val, idx) => {
    if (val === "") empty.push(idx);
  });

  if (empty.length === 0) return;

  let moveIndex = empty[Math.floor(Math.random() * empty.length)];

  board[moveIndex] = current;
  render();

  if (checkWin(current)) {
    showResult(current + " Wins!");
    return;
  }

  if (!board.includes("")) {
    showResult("Draw!");
    return;
  }

  current = current === "X" ? "O" : "X";
  updateTurn();
}

// 🟢 RENDER BOARD
function render() {
  document.querySelectorAll(".cell").forEach((c, i) => {
    c.textContent = board[i];
  });
}

// 🟢 TURN UPDATE
function updateTurn() {
  document.getElementById("turn").textContent = "Turn: " + current;
}

// 🟢 WIN CHECK
function checkWin(p) {
  let n = grid;
  let lines = [];

  // rows
  for (let r = 0; r < n; r++) {
    lines.push([...Array(n)].map((_, i) => r * n + i));
  }

  // cols
  for (let c = 0; c < n; c++) {
    lines.push([...Array(n)].map((_, i) => i * n + c));
  }

  // diagonals
  lines.push([...Array(n)].map((_, i) => i * n + i));
  lines.push([...Array(n)].map((_, i) => i * n + (n - i - 1)));

  return lines.some(line => line.every(i => board[i] === p));
}

// 🟢 RESULT POPUP
function showResult(text) {
  document.getElementById("popup").classList.remove("hidden");
  document.getElementById("result").textContent = text;
}

// 🟢 RESTART
function restart() {
  location.reload();
}