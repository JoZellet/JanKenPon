const choices = ["Rock", "Paper", "Scissors"];

function getHumanChoice() {
    let humanChoice = parseInt(prompt("Choose: 1 for Rock, 2 for Paper, or 3 for Scissors"));
    if (humanChoice >= 1 && humanChoice <= 3) {
        return choices[humanChoice - 1];
    }
    return "Invalid choice";
}

function getComputerChoice() {
    let computerChoice = Math.floor(Math.random() * 3);
    return choices[computerChoice];
}

function getWinner(human, computer) {
    if (human === computer) {
        return "Empate";
    }
    if ((human === "Rock" && computer === "Scissors") ||
        (human === "Paper" && computer === "Rock") ||
        (human === "Scissors" && computer === "Paper")) {
        return "Ganaste";
    } else {
        return "Perdiste";
    }
}

let humanScore = 0;
let computerScore = 0;

for (let round = 1; round <= 3; round++) {
    const human = getHumanChoice();
    const computer = getComputerChoice();
    const result = getWinner(human, computer);
    console.log("ronda #" + round);
    console.log("human: " + human);
    console.log("computer: " + computer);
    console.log(result);

    if (result === "Ganaste") {
        humanScore++;
    } else if (result === "Perdiste") {
        computerScore++;
    }
}

console.log(`Score final - Humano: ${humanScore}, Computadora: ${computerScore}`);
if (humanScore > computerScore) {
    alert("¡Ganaste el juego! Felicitaciones!");
} else if (computerScore > humanScore) {
    alert("¡Perdiste el juego! Mejor suerte la próxima vez!");
} else {
    alert("¡Empataste el juego! Ve por la revancha!");
}