   //Q: NO: 1. Uppercase or Lowercase Letter

let input = prompt("Enter a single character:");
let charCode = input.charCodeAt(0);

if (charCode >= 48 && charCode <= 57) {
    alert("The input is a number");
} else if (charCode >= 65 && charCode <= 90) {
    alert("The input is an uppercase letter");
} else if (charCode >= 97 && charCode <= 122) {
    alert("The input is a lowercase letter");
} else {
    alert("The input is not a number or letter");
}

    //Q: NO: 2. Accept two integers and display the larger

    let num1 = parseInt(prompt("Enter first integer:"));
let num2 = parseInt(prompt("Enter second integer:"));

if (num1 > num2) {
    alert(num1 + " is larger");
} else if (num2 > num1) {
    alert(num2 + " is larger");
} else {
    alert("Both numbers are equal");
}
       
    //Q: NO: 3. Check if number is positive , negative, or zero

    let number = parseFloat(prompt("Enter a number:"));

if (number > 0) {
    alert("The number is positive");
} else if (number < 0) {
    alert("The number is negative");
} else {
    alert("The number is zero");
}

      //Q: NO: 4. Check if a character is a vowel or consonant

      let char = prompt("Enter a single character:").toLowerCase();

if (char === 'a' || char === 'e' || char === 'i' || char === 'o' || char === 'u') {
    alert(true);
} else {
    alert(false);
}
      
       //Q: NO: 5. Password validation
let correctPassword = "abc123";
let userPassword = prompt("Enter your password:");

if (!userPassword) {
    alert("Please enter your password");
} else if (userPassword === correctPassword) {
    alert("Correct! The password you entered matches the original password");
} else {
    alert("Incorrect password");
}
    
    //Q: NO: 6. Fix the broken if/else statement
var greeting;
var hour = 13;

if (hour < 18) {
    greeting = "Good day";
} else {
    greeting = "Good evening";
}

alert(greeting);
  
      //Q: NO: 7. Time-based greeting using 24-hour format      
let time = parseInt(prompt("Enter time in 24-hour format (e.g., 1900):"));
if (time >= 0 && time < 1200) {
    alert("Good morning");
} else if (time >= 1200 && time < 1700) {
    alert("Good afternoon");
} else if (time >= 1700 && time < 2100) {
    alert("Good evening");
} else if (time >= 2100 && time <= 2359) {
    alert("Good night");
} else {
    alert("Invalid time");
}