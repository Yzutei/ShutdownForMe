document.addEventListener("DOMContentLoaded", () => {
  const showTimerButton = document.getElementById("showTimerButton");
  const timerContainer = document.getElementById("timerContainer");
  const startTimerButton = document.getElementById("startTimerButton");
  const shutdownButton = document.getElementById("shutdownButton");
  const restartButton = document.getElementById("restartButton");
  const sleepButton = document.getElementById("sleepButton");
  const cancelButton = document.getElementById("cancelButton");
  const timerAction = document.getElementById("timerAction");

  let countdownInterval = null;

  showTimerButton.addEventListener("click", () => {
    timerContainer.classList.toggle("hidden");
  });

  function getTotalSeconds() {
    const hours = Number(document.getElementById("timerHours").value) || 0;
    const minutes = Number(document.getElementById("timerMinutes").value) || 0;
    const seconds = Number(document.getElementById("timerSeconds").value) || 0;
    return hours * 3600 + minutes * 60 + seconds;
  }

  function startVisualTimer(totalSeconds) {
    clearInterval(countdownInterval);
    const display = document.getElementById("countdownDisplay");
    const timeText = document.getElementById("timeRemaining");
    const bar = document.getElementById("progressBar");

    if (totalSeconds <= 0) {
      if (display) display.classList.add("hidden");
      return;
    }

    if (display) display.classList.remove("hidden");
    let remaining = totalSeconds;

    function updateUI() {
      const h = String(Math.floor(remaining / 3600)).padStart(2, "0");
      const m = String(Math.floor((remaining % 3600) / 60)).padStart(2, "0");
      const s = String(remaining % 60).padStart(2, "0");
      if (timeText) timeText.textContent = `${h}:${m}:${s}`;

      const percentage = (remaining / totalSeconds) * 100;
      if (bar) bar.style.width = percentage + "%";
    }

    updateUI();

    countdownInterval = setInterval(() => {
      remaining--;
      if (remaining < 0) {
        clearInterval(countdownInterval);
        if (display) display.classList.add("hidden");
        return;
      }
      updateUI();
    }, 1000);
  }

  function stopVisualTimer() {
    clearInterval(countdownInterval);
    const display = document.getElementById("countdownDisplay");
    if (display) {
      display.classList.add("hidden");
    }
  }

  function sendToBackend(action, totalSeconds) {
    fetch("/" + action, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ seconds: totalSeconds }),
    })
      .then((response) => response.json())
      .then((data) => {
        alert(data.message);
        if (action === "cancel") {
          stopVisualTimer();
        } else if (totalSeconds > 0 && action !== "sleep") {
          startVisualTimer(totalSeconds);
        } else {
          stopVisualTimer();
        }
      })
      .catch((error) => {
        console.error("Error:", error);
      });
  }

  if (shutdownButton) {
    shutdownButton.addEventListener("click", () => {
      sendToBackend("shutdown", getTotalSeconds());
    });
  }

  if (restartButton) {
    restartButton.addEventListener("click", () => {
      sendToBackend("restart", getTotalSeconds());
    });
  }

  if (sleepButton) {
    sleepButton.addEventListener("click", () => {
      sendToBackend("sleep", 0);
    });
  }

  if (cancelButton) {
    cancelButton.addEventListener("click", () => {
      sendToBackend("cancel", 0);
    });
  }

  if (startTimerButton) {
    startTimerButton.addEventListener("click", () => {
      const totalSeconds = getTotalSeconds();
      if (totalSeconds <= 0) {
        alert("Enter a valid time.");
        return;
      }
      const action = timerAction ? timerAction.value : "shutdown";
      sendToBackend(action, totalSeconds);
    });
  }
});
