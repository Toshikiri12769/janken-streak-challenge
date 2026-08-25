const handLabels = {
  rock: "グー",
  scissors: "チョキ",
  paper: "パー",
};

const hands = ["rock", "scissors", "paper"];
const winMap = {
  rock: "scissors",
  scissors: "paper",
  paper: "rock",
};

const currentStreakEl = document.getElementById("currentStreak");
const bestStreakEl = document.getElementById("bestStreak");
const resultMainEl = document.getElementById("resultMain");
const resultSubEl = document.getElementById("resultSub");
const resultBoardEl = document.getElementById("resultBoard");
const historyListEl = document.getElementById("historyList");
const resetButtonEl = document.getElementById("resetButton");

let currentStreak = 0;
let bestStreak = 0;
let history = [];

function pickCpuHand() {
  const index = Math.floor(Math.random() * hands.length);
  return hands[index];
}

function judge(playerHand, cpuHand) {
  if (playerHand === cpuHand) {
    return "draw";
  }
  if (winMap[playerHand] === cpuHand) {
    return "win";
  }
  return "lose";
}

function resultMessage(result) {
  if (result === "win") {
    return "勝ち! 連勝を伸ばそう。";
  }
  if (result === "lose") {
    return "負け... 連勝はリセット。";
  }
  return "引き分け。連勝はそのまま。";
}

function updateResultStyle(result) {
  resultBoardEl.classList.remove("result-win", "result-lose", "result-draw");

  if (result === "win") {
    resultBoardEl.classList.add("result-win");
    return;
  }
  if (result === "lose") {
    resultBoardEl.classList.add("result-lose");
    return;
  }
  resultBoardEl.classList.add("result-draw");
}

function updateScore(result) {
  if (result === "win") {
    currentStreak += 1;
    if (currentStreak > bestStreak) {
      bestStreak = currentStreak;
    }
  } else if (result === "lose") {
    currentStreak = 0;
  }

  currentStreakEl.textContent = String(currentStreak);
  bestStreakEl.textContent = String(bestStreak);
}

function updateHistory(playerHand, cpuHand, result) {
  const line = `あなた: ${handLabels[playerHand]} / CPU: ${handLabels[cpuHand]} -> ${resultMessage(result)}`;
  history.unshift(line);
  history = history.slice(0, 5);

  historyListEl.innerHTML = "";
  history.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = item;
    historyListEl.appendChild(li);
  });
}

function play(playerHand) {
  const cpuHand = pickCpuHand();
  const result = judge(playerHand, cpuHand);

  resultMainEl.textContent = resultMessage(result);
  resultSubEl.textContent = `あなた: ${handLabels[playerHand]} / CPU: ${handLabels[cpuHand]}`;

  updateResultStyle(result);
  updateScore(result);
  updateHistory(playerHand, cpuHand, result);
}

function resetGame() {
  currentStreak = 0;
  bestStreak = 0;
  history = [];

  currentStreakEl.textContent = "0";
  bestStreakEl.textContent = "0";
  resultMainEl.textContent = "ゲーム開始。最初の1手をどうぞ。";
  resultSubEl.textContent = "あなた: - / CPU: -";
  resultBoardEl.classList.remove("result-win", "result-lose", "result-draw");

  historyListEl.innerHTML = "<li class=\"history-empty\">まだ対戦履歴はありません。</li>";
}

document.querySelectorAll(".hand-btn").forEach((button) => {
  button.addEventListener("click", () => {
    play(button.dataset.hand);
  });
});

resetButtonEl.addEventListener("click", resetGame);
