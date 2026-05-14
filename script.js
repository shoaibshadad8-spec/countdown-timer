function startCountdown() {
  let timeLeft = 5;

  document.getElementById("timer").textContent = timeLeft;

  let countdown = setInterval(() => {
    timeLeft--;

    document.getElementById("timer").textContent = timeLeft;

    if (timeLeft <= 0) {
      clearInterval(countdown);

      setTimeout(() => {
        alert("Time's up!");
      }, 500);
    }
  }, 1000);
}
