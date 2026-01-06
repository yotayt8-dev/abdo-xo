const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");

let currentPlayer = "X";
let gameActive = true;

const winConditions = [
  [0,1,2],[3,4,5],[6,7,8],
  [0,3,6],[1,4,7],[2,5,8],
  [0,4,8],[2,4,6]
];

// رسالة البداية
statusText.textContent = "دور اللاعب X";

cells.forEach(cell => {
  cell.addEventListener("click", () => {
    if (!gameActive || cell.textContent !== "") return;

    cell.textContent = currentPlayer;
    cell.classList.add(currentPlayer.toLowerCase()); // x أو o

    if (checkWinner(currentPlayer)) return;
    if (isDraw()) return;

    // تبديل الدور
    currentPlayer = currentPlayer === "X" ? "O" : "X";
    statusText.textContent = `دور اللاعب ${currentPlayer}`;
  });
});

// التحقق من الربح + تلوين المربعات + Restart أوتوماتيك
function checkWinner(player) {
  for (let condition of winConditions) {
    const [a, b, c] = condition;

    if (
      cells[a].textContent === player &&
      cells[b].textContent === player &&
      cells[c].textContent === player
    ) {
      cells[a].classList.add("win");
      cells[b].classList.add("win");
      cells[c].classList.add("win");

      statusText.textContent = `🎉 اللاعب ${player} ربح!`;
      gameActive = false;

      setTimeout(restartGame, 2000); // Restart أوتوماتيك
      return true;
    }
  }
  return false;
}

// التحقق من التعادل
function isDraw() {
  let draw = true;
  cells.forEach(cell => {
    if (cell.textContent === "") draw = false;
  });

  if (draw) {
    statusText.textContent = "😐 تعادل!";
    gameActive = false;
    setTimeout(restartGame, 2000);
    return true;
  }
  return false;
}

// إعادة اللعبة (Restart)
function restartGame() {
  cells.forEach(cell => {
    cell.textContent = "";
    cell.classList.remove("x", "o", "win");
  });
  currentPlayer = "X";
  gameActive = true;
  statusText.textContent = "دور اللاعب X";
}
