
// Game choices array
const choices = ["Rock", "Paper", "Scissors"];

// Score object
let score = {
    player: 0,
    computer: 0
};

// Game state
let gameStarted = false;
let round = 0;

// HTML elements
const playerScore = document.getElementById("player-score");
const computerScore = document.getElementById("computer-score");
const roundCounter = document.getElementById("round-counter");

const gameStatus = document.getElementById("game-status");
const message = document.getElementById("message");

const playerChoiceDisplay = document.getElementById("player-choice");
const computerChoiceDisplay = document.getElementById("computer-choice");

const startBtn = document.getElementById("start-btn");
const restartBtn = document.getElementById("restart-btn");

const choiceButtons = document.querySelectorAll(".choice");

// Start game
startBtn.addEventListener("click", function () {

    gameStarted = true;

    startBtn.disabled = true;
    restartBtn.disabled = false;

    choiceButtons.forEach(button => {
        button.disabled = false;
    });

    gameStatus.textContent = "Choose Your Move!";
    message.textContent = "Select Rock, Paper, or Scissors.";

});

// Play game
function playGame(playerChoice) {

    if (!gameStarted) return;

    // Computer random choice
    const computerChoice =
        choices[Math.floor(Math.random() * choices.length)];

    round++;

    let result = "";

    // Check winner
    if (playerChoice === computerChoice) {

        result = "draw";

        gameStatus.textContent = "🤝 It's a Draw!";
        message.textContent = "Both players chose the same move!";

    } else if (
        (playerChoice === "Rock" && computerChoice === "Scissors") ||
        (playerChoice === "Paper" && computerChoice === "Rock") ||
        (playerChoice === "Scissors" && computerChoice === "Paper")
    ) {

        result = "win";

        score.player++;

        gameStatus.textContent = "🎉 YOU WIN!";
        message.textContent = "Excellent! You beat the computer!";

    } else {

        result = "lose";

        score.computer++;

        gameStatus.textContent = "😢 YOU LOSE!";
        message.textContent = "The computer wins this round. Try again!";

    }

    // Update display
    playerScore.textContent = score.player;
    computerScore.textContent = score.computer;

    roundCounter.textContent = "Round: " + round;

    playerChoiceDisplay.textContent = playerChoice;
    computerChoiceDisplay.textContent = computerChoice;

}

// Connect choice buttons
choiceButtons.forEach(button => {

    button.addEventListener("click", function () {

        const playerChoice = this.dataset.choice;

        playGame(playerChoice);

    });

});

// Restart game
restartBtn.addEventListener("click", function () {

    score.player = 0;
    score.computer = 0;
    round = 0;

    gameStarted = true;

    playerScore.textContent = "0";
    computerScore.textContent = "0";

    roundCounter.textContent = "Round: 0";

    playerChoiceDisplay.textContent = "-";
    computerChoiceDisplay.textContent = "-";

    gameStatus.textContent = "Choose Your Move!";
    message.textContent = "Game restarted! Good luck!";

    choiceButtons.forEach(button => {
        button.disabled = false;
    });

    startBtn.disabled = true;
    restartBtn.disabled = false;

});
