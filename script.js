const submit = document.getElementById('submit-button');
const rock = document.getElementById('rock');
const paper = document.getElementById('paper');
const scissors = document.getElementById('scissors');
const score = document.getElementById('scores');
const computer = document.getElementById('computer-choise');
const result = document.getElementById('result');

let computerChoise = "";
let playerChoise = "";

let playerScore = 0;
let computerScore = 0;

function getRandomInt(max, min) {
    return Math.floor(Math.random() * (max - min + 1) + min);
}

console.log("Hello, World!");

const choises = ["rock", "paper", "scissors"];

submit.addEventListener('click', () => {
    if (playerChoise) {
        let randomInt = getRandomInt(2, 0);
        computerChoise = choises[randomInt];
        console.log(computerChoise);
        console.log('Submited!');

        if (computerChoise === "rock") {
            computer.textContent = "👊";
        }
        else if (computerChoise === "paper") {
            computer.textContent = "✋";
        }
        else {
            computer.textContent = "✌️";
        }

        if (playerChoise === computerChoise) {
            computerChoise = "";
            playerChoise = "";
            result.textContent = "Draw";
        }
        else if ((playerChoise === "paper" && computerChoise === "rock") || (playerChoise === "scissors" && computerChoise === "paper") || (playerChoise === "rock" && computerChoise === "scissors")) {
            result.textContent = "You won";
            computerChoise = "";
            playerChoise = "";
            playerScore += 1;
        }
        else {
            computerChoise = "";
            playerChoise = "";
            result.textContent = "You lost";
            computerScore += 1;
        }

        let scoreText = `You: ${playerScore} - Computer: ${computerScore}`;
        score.textContent = scoreText;
    }
    else {
        result.textContent = "You must pick one to play!";
    }
});

rock.addEventListener('click', () => {
    playerChoise = "rock";
});

paper.addEventListener('click', () => {
    playerChoise = "paper";
});

scissors.addEventListener('click', () => {
    playerChoise = "scissors";
});