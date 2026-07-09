import { generateSecretNumber, checkGuess } from "./game.js";

const secretNumber = generateSecretNumber(1, 100);
let attempts = 0;

const input = document.getElementById("guess-input");
const button = document.getElementById("guess-btn");
const result = document.getElementById("result");
const attemptsDisplay = document.getElementById("attempts");

button.addEventListener("click", () => {
  const guess = Number(input.value);

  if (!guess || guess < 1 || guess > 100) {
    result.textContent = "Please enter a number between 1 and 100.";
    return;
  }

  attempts++;
  const outcome = checkGuess(guess, secretNumber);

  if (outcome === "correct") {
    result.textContent = `Correct! The number was ${secretNumber}.`;
    button.disabled = true;
  } else if (outcome === "higher") {
    result.textContent = "Try higher.";
  } else {
    result.textContent = "Try lower.";
  }

  attemptsDisplay.textContent = `Attempts: ${attempts}`;
});
