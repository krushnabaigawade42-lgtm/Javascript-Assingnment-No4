// Guessing Number Game

const prompt = require("prompt-sync")();

let randomNumber = Math.floor(Math.random() * 10) + 1; // random number between 1-10
let guess;

do {
    guess = parseInt(prompt("Guess a number between 1 and 10: "));

    if (guess === randomNumber) {
        console.log("Correct! You guessed the right number.");
    } 
    else {
        console.log("Wrong guess. Try again!");
    }

} while (guess !== randomNumber);