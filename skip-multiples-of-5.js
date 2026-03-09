// Print numbers from 1 to 50 but skip multiples of 5

for (let i = 1; i <= 50; i++) {
    if (i % 5 === 0) {
        continue;   // skip multiples of 5
    }
    console.log(i);
}