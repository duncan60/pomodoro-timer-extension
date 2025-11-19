const selectionView = document.getElementById("selection-view");
const countdownView = document.getElementById("countdown-view");
const timerDisplay = document.getElementById("timer-display");
const statusDiv = document.getElementById("status");

let timerInterval;
let timesUpTimeout;
let returnToSelectionTimeout;

function clearAllTimeouts() {
  if (timesUpTimeout) clearTimeout(timesUpTimeout);
  if (returnToSelectionTimeout) clearTimeout(returnToSelectionTimeout);
}

function formatTime(ms) {
  const totalSeconds = Math.ceil(ms / 1000);
  const m = Math.floor(totalSeconds / 60);
  const s = totalSeconds % 60;
  return `${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
}

function showCountdown(targetTime, currentMode, colorClass) {
  clearAllTimeouts();
  selectionView.classList.add("hidden");
  document.getElementById("stop-timer").classList.remove("hidden");
  document.getElementById("go-back").classList.add("hidden");
  countdownView.classList.remove("hidden");
  statusDiv.textContent = currentMode || "Focus mode on!";

  // Reset classes
  timerDisplay.className = "";
  if (colorClass) {
    timerDisplay.classList.add(colorClass);
  }

  const update = () => {
    const now = Date.now();
    const remaining = targetTime - now;

    if (remaining <= 0) {
      clearInterval(timerInterval);
      timerDisplay.textContent = "00:00";

      timerDisplay.textContent = "Time's up!";
      document.getElementById("stop-timer").classList.add("hidden");
      document.getElementById("go-back").classList.remove("hidden");
    } else {
      timerDisplay.textContent = formatTime(remaining);
    }
  };

  update();
  timerInterval = setInterval(update, 1000);
}

function showSelection() {
  clearAllTimeouts();
  clearInterval(timerInterval);
  selectionView.classList.remove("hidden");
  countdownView.classList.add("hidden");
  statusDiv.textContent = "Select a mode to start";
  timerDisplay.className = ""; // Reset color
}

function startTimer(minutes, modeName, colorClass) {
  const seconds = minutes * 60;
  const targetTime = Date.now() + seconds * 1000;

  chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
    chrome.runtime.sendMessage({
      action: "startTimer",
      seconds,
      tabId: tabs[0]?.id,
      mode: modeName,
      colorClass: colorClass
    });
    // Don't close window, show countdown
    showCountdown(targetTime, modeName, colorClass);
  });
}

document.getElementById("pomodoro").addEventListener("click", () => startTimer(25, "Pomodoro (25m)", "text-pomodoro"));
document.getElementById("short-break").addEventListener("click", () => startTimer(5, "Short Break (5m)", "text-short-break"));
document.getElementById("long-break").addEventListener("click", () => startTimer(15, "Long Break (15m)", "text-long-break"));

document.getElementById("stop-timer").addEventListener("click", () => {
  chrome.runtime.sendMessage({ action: "resetTimer" });
  showSelection();
});

document.getElementById("go-back").addEventListener("click", () => {
  chrome.runtime.sendMessage({ action: "resetTimer" });
  showSelection();
});
