// Find first number between 1 and 100 divisible by 7

for (let i = 1; i <= 100; i++) {
    if (i % 7 === 0) {
        console.log("First number divisible by 7 is:", i);
        break;   // stop the loop
    }
}