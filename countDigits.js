let num = 123456;  // given number
let count = 0;

while (num > 0) {
    num = Math.floor(num / 10); // remove last digit
    count++;
}

console.log("Number of digits:", count);