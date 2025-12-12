var money = 0;
var plannedRounds = 0;
var playedRounds = 0;
function rollDie() {
  return Math.floor(Math.random() * 6) + 1;
}

function playOneRound() {
  var roundsInput = document.getElementById("rounds");
  var inputRounds = parseInt(roundsInput.value, 10);

  if (isNaN(inputRounds) || inputRounds <= 0) {
    alert("Please enter a positive number of rounds.");
    return;
  }
  if (plannedRounds === 0 || playedRounds >= plannedRounds) {
    plannedRounds = inputRounds;
    playedRounds = 0;
  } else {
    if (inputRounds !== plannedRounds) {
      plannedRounds = inputRounds;
      playedRounds = 0;
    }
  }
  if (playedRounds >= plannedRounds) {
    alert("Game is already finished. Enter a new number of rounds to start again.");
    return;
  }
  var die1 = 1;
  var die2 = 1;
  var sum = 0;
  var message = "";

  for (var i = 0; i < 1; i++) {
    die1 = rollDie();
    die2 = rollDie();
    sum = die1 + die2;

    if (sum >= 9) {
      money = money + 5;
      message = die1 + " + " + die2 + " = " + sum + ". You win $5.";
    } else if (sum <= 5) {
      money = money - 5;
      message = die1 + " + " + die2 + " = " + sum + ". I win $5.";
    } else {
      message =
        die1 + " + " + die2 + " = " + sum +
        ". It's a draw, nobody wins or loses.";
    }
  }
  playedRounds = playedRounds + 1;
  var die1Img = document.getElementById("die1");
  var die2Img = document.getElementById("die2");
  die1Img.src = "dice" + die1 + ".png";
  die2Img.src = "dice" + die2 + ".png";
  var balanceText = document.getElementById("balance");
  balanceText.textContent = "Money Balance: $" + money;
  var resultText = document.getElementById("resultText");
  resultText.textContent = message;
  var remaining = plannedRounds - playedRounds;
  var roundText = document.getElementById("roundText");

  if (remaining > 0) {
    roundText.textContent = "Rounds left: " + remaining;
  } else {
    roundText.textContent =
      "Game finished after " + plannedRounds + " rounds. Rounds left: 0.";
  }
}
window.onload = function () {
  var playButton = document.getElementById("playButton");
  playButton.onclick = playOneRound;
};