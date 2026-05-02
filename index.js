const buttons = document.querySelectorAll("button");
const resultEl = document.querySelector("#result");
const beatsName = document.querySelector("#beatsName");
const drowScore = document.querySelector("#draw-score");
const userScore = document.querySelector("#user-score");
const computerScore = document.querySelector("#computer-score");

let drowScoreCount = +drowScore.textContent;
let userScoreCount = +userScore.textContent;
let computerScoreCount = +computerScore.textContent;

Array.from(buttons).forEach((button) => {
  button.addEventListener("click", function () {
    const result = playRound(button.id, computerPlay());
    resultEl.textContent = result;
  });
});

function computerPlay() {
  const choices = ["rock", "paper", "scissors"];
  const randomChoice = Math.floor(Math.random() * choices.length);
  return choices[randomChoice];
}

function playRound(playerSelection, computerSelection) {
  if (playerSelection === computerSelection) {
    drowScoreCount++;
    drowScore.textContent = drowScoreCount;
    return "Draw! random is " + computerSelection;
  } else if (
    (playerSelection === "rock" && computerSelection === "scissors") ||
    (playerSelection === "paper" && computerSelection === "rock") ||
    (playerSelection === "scissors" && computerSelection === "paper")
  ) {
    userScoreCount++;
    userScore.textContent = userScoreCount;
    return "You win! random is " + computerSelection;
  } else {
    computerScoreCount++;
    computerScore.textContent = computerScoreCount;
    return "You lost! random is " + computerSelection;
  }
}
