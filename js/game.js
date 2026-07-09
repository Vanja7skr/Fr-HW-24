export function generateSecretNumber(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export function checkGuess(guess, secret) {
  if (guess === secret) return "correct";
  if (guess < secret) return "higher";
  return "lower";
}
