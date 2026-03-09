let num = 121;          
let originalNum = num;  
let reverse = 0;

while (num > 0) {
    let digit = num % 10;            
    reverse = reverse * 10 + digit;  
    num = Math.floor(num / 10);      
}

if (originalNum === reverse) {
    console.log(originalNum + " is a palindrome");
} else {
    console.log(originalNum + " is not a palindrome");
}