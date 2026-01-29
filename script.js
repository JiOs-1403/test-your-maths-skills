"use strict";

let firstNumber = Number(Math.trunc(Math.random() * 50) + 1);
let secondNumber = Number(Math.trunc(Math.random() * 50) + 1);
let result;
// Number(Math.trunc(Math.random() * 20) + 1);
let timeLeft = 60;
let timerInterval;
let gameStarted = false;
let highscore = 60;

function startTimer() {
  timerInterval = setInterval(function () {
    timeLeft--;

    if (timeLeft <= 0) {
      timeLeft = 0;
      document.querySelector(".sec").textContent = "0s";
      clearInterval(timerInterval);
      document.querySelector(".check").disabled = true;
      document.querySelector(".sec").style.color = "red";
      document.querySelector(".feedback").textContent = "Time's up⏰";
    } else {
      document.querySelector(".sec").textContent = timeLeft + "s";
    }
  }, 1000);
}

function stopTimer() {
  clearInterval(timerInterval);
}

const firstGuess = document.querySelector(".number1");
const secondGuess = document.querySelector(".number2");
document.querySelectorAll(".operations").forEach((button) => {
  button.addEventListener("click", function () {
    if (!gameStarted) {
      startTimer();
      gameStarted = true;
    }

    firstGuess.textContent = firstNumber;
    firstGuess.style.border = "#002344 1px solid";
    firstGuess.style.padding = "32px";

    secondGuess.textContent = secondNumber;
    secondGuess.style.border = "#002344 1px solid";
    secondGuess.style.padding = "32px";

    if (button.classList.contains("add")) {
      result = firstNumber + secondNumber;
    } else if (button.classList.contains("subtract")) {
      result = Math.abs(firstNumber - secondNumber);
    } else if (button.classList.contains("multiply")) {
      result = firstNumber * secondNumber;
    }
  });
});

document.querySelector(".check").addEventListener("click", function () {
  console.log(result);
  stopTimer();
  const answer = Number(document.querySelector(".guess").value);
  if (answer === result) {
    document.querySelector(".feedback").textContent = "✅";
    if (60 - timeLeft < highscore) {
      highscore = 60 - timeLeft;
      document.querySelector(".high").textContent = highscore + "s";
    }
  } else if (answer < 0) {
    document.querySelector(".feedback").textContent = "⛔️";
  } else if (!answer) {
    document.querySelector(".feedback").textContent = "⛔️";
  } else if (60 - timeLeft < highscore) {
    document.querySelector(".high").textContent = highscore + "s";
  } else {
    document.querySelector(".feedback").textContent = "❌";
  }
  this.disabled = true;
});

document.querySelector(".again").addEventListener("click", function () {
  document.querySelector(".check").disabled = false;
  firstNumber = Number(Math.trunc(Math.random() * 50) + 1);
  secondNumber = Number(Math.trunc(Math.random() * 50) + 1);
  stopTimer();
  timeLeft = 60;
  gameStarted = false;
  document.querySelector(".sec").textContent = timeLeft + "s";

  firstGuess.textContent = "";
  firstGuess.style.border = "none";
  firstGuess.style.padding = "0px";

  secondGuess.textContent = "";
  secondGuess.style.border = "none";
  secondGuess.style.padding = "0px";

  document.querySelector(".guess").value = "";
  document.querySelector(".feedback").textContent = "";
  console.log("this works?");
});
