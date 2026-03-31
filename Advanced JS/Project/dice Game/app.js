// 1) Get elements from HTML (DOM)
const dice1El = document.getElementById("dice1");
const dice2El = document.getElementById("dice2");

const totalEl = document.getElementById("total");
const attemptsEl = document.getElementById("attempts");
const winsEl = document.getElementById("wins");
const lossesEl = document.getElementById("losses");
const bestScoreEl = document.getElementById("bestScore");

const messageEl = document.getElementById("message");

const rollBtn = document.getElementById("rollBtn");
const resetBtn = document.getElementById("resetBtn");

// 2) Game data (scoreboard)
let attempts = 0;
let wins = 0;
let losses = 0;

// best score persisted across sessions
const savedBest = localStorage.getItem('bestScore');
let bestScore = savedBest ? Number(savedBest) : 0;
if (bestScoreEl) bestScoreEl.textContent = bestScore;
// initialize losses display
if (lossesEl) lossesEl.textContent = losses;

// 3) Dice faces (number -> emoji)
const diceFaces = ["⚀","⚁","⚂","⚃","⚄","⚅"];

// 4) Helper: roll a dice (1 to 6)
function rollDiceNumber() {
  return Math.floor(Math.random() * 6) + 1;
}

// 5) When we click ROLL
rollBtn.addEventListener("click", () => {
  const d1 = rollDiceNumber();
  const d2 = rollDiceNumber();

  // show emojis
  dice1El.textContent = diceFaces[d1 - 1];
  dice2El.textContent = diceFaces[d2 - 1];

  const total = d1 + d2;

  // update attempts
  attempts++;
  attemptsEl.textContent = attempts;

  // show total
  totalEl.textContent = total;

  // update best score if this total is higher
  if (total > bestScore) {
    bestScore = total;
    localStorage.setItem('bestScore', String(bestScore));
    if (bestScoreEl) bestScoreEl.textContent = bestScore;
  }

  // win rule: total must be exactly 12
  if (total === 12) {
    wins++;
    if (winsEl) winsEl.textContent = wins;
    messageEl.textContent = "🎉 You WIN! Exact 12!";
    messageEl.className = "mt-4 text-center text-xl font-semibold text-green-400";
  } else {
    // not a win -> count as loss
    losses++;
    if (lossesEl) lossesEl.textContent = losses;
    messageEl.textContent = "😄 Try again! You can do it!";
    messageEl.className = "mt-4 text-center text-xl font-semibold text-yellow-300";
  }

  // lucky six rule: if any die is 6 show special message (append)
  if (d1 === 6 || d2 === 6) {
    // append lucky text
    messageEl.textContent = messageEl.textContent + ' 🔥 Lucky Six!';
  }
});

// 6) Reset game
resetBtn.addEventListener("click", () => {
  attempts = 0;
  wins = 0;
  losses = 0;

  dice1El.textContent = "🎲";
  dice2El.textContent = "🎲";

  totalEl.textContent = "0";
  attemptsEl.textContent = "0";
  winsEl.textContent = "0";
  if (lossesEl) lossesEl.textContent = "0";

  messageEl.textContent = "Click ROLL to start!";
  messageEl.className = "mt-4 text-center text-xl font-semibold";
});
