// finding elements
const buttons = document.querySelectorAll("button");
const resultEl = document.querySelector("#result");
const drowScore = document.querySelector("#draw-score");
const userScore = document.querySelector("#user-score");
const computerScore = document.querySelector("#computer-score");
const remainingAttempts = document.querySelector(".remaining-number");

// string convert to number
let drowScoreCount = +drowScore.textContent;
let userScoreCount = +userScore.textContent;
let computerScoreCount = +computerScore.textContent;
let totalAttempts = +remainingAttempts.textContent;
let attempts = 0;

// event create
Array.from(buttons).map((button) => {
  button.addEventListener("click", () => {
    attempts++;

    if (attempts === totalAttempts) {
      buttons.forEach((btn) => {
        btn.disabled = true;
      });
    }
    const result = playRound(button.id, computerPlay());
    resultEl.textContent = result;
    remainingAttempts.innerHTML = `${totalAttempts - attempts}`;
  });
});

// random index number generate
const computerPlay = () => {
  const choices = ["rock", "paper", "scissors"];
  const randomChoice = Math.floor(Math.random() * choices.length);
  return choices[randomChoice];
};

// selection
const playRound = (playerSelection, computerSelection) => {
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
};
