const prompt = require("prompt-sync")();

let choice;

do {
    console.log("\n--- MENU ---");
    console.log("1. Say Hello");
    console.log("2. Say Bye");
    console.log("3. Exit");

    choice = prompt("Enter your choice: ");

    if (choice == 1) {
        console.log("Hello!");
    } 
    else if (choice == 2) {
        console.log("Bye!");
    } 
    else if (choice == 3) {
        console.log("Exiting program...");
    } 
    else {
        console.log("Invalid choice");
    }

} while (choice != 3);