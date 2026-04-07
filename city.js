// Q:No:1 City Welcome Message 
let city = prompt("Enter your city name:");
if (city && city.toLowerCase() === "karachi") {
    alert("Welcome to the city of lights!");
}

// Q:No:2. Gender Greeting Message
let gender = prompt("Enter your gender (male/female):");
if (gender && gender.toLowerCase() === "male") {
    alert("Good Morning Sir.");
} else if (gender && gender.toLowerCase() === "female") {
    alert("Good Morning Ma’am.");
}

// Q: No: 3. Traffic Signal Message (FIXED)
let signalColor = prompt("Enter traffic signal color (Red, Yellow, Green):");
if (signalColor) {
    let color = signalColor.toLowerCase();
    if (color === "red") {
        alert("Must Stop");
    } else if (color === "yellow") {
        alert("Ready to move");
    } else if (color === "green") {
        alert("Move now");
    }
}

// Q: No: 4. Fuel Check Message
let fuel = parseFloat(prompt("Enter remaining fuel in litres:"));
if (fuel < 0.25) {
    alert("Please refill the fuel in your car");
}

// Q: No: 5. Marksheet Logic
let marks1 = +prompt("Marks in Sub 1:");
let marks2 = +prompt("Marks in Sub 2:");
let marks3 = +prompt("Marks in Sub 3:");
let totalMarks = +prompt("Total Marks:");

let obtained = marks1 + marks2 + marks3;
let percentage = (obtained / totalMarks) * 100;

let grade, remarks;
if (percentage >= 80) { grade = "A-one"; remarks = "Excellent"; }
else if (percentage >= 70) { grade = "A"; remarks = "Good"; }
else if (percentage >= 60) { grade = "B"; remarks = "You need to improve"; }
else { grade = "Fail"; remarks = "Sorry"; }

document.write(`<h1>Marks Sheet</h1> Total marks: ${totalMarks}<br> Marks obtained: ${obtained}<br> Percentage: ${percentage.toFixed(2)}%<br> Grade: ${grade}<br> Remarks: ${remarks}<hr>`); 

// Q: NO: 6. Guess Game
let secretNum = 7;
let guess = +prompt("Guess the secret number (1-10):");
if (guess === secretNum) {
    alert("Bingo! Correct answer");
} else if (guess + 1 === secretNum || guess - 1 === secretNum) {
    alert("Close enough to the correct answer");
}

// Q: NO: 7. Divisibility Check
let numDiv = +prompt("Enter a number to check divisibility by 3:");
if (numDiv % 3 === 0) {
    alert("The number is divisible by 3");
}

// Q: NO: 8. Even or Odd Check
let checkNum = +prompt("Enter number to check Even/Odd:");
if (checkNum % 2 === 0) {
    alert("It is an Even number");
} else {
    alert("It is an Odd number");
}

// Q: NO: 9. Temperature Message
let temp = +prompt("Enter current temperature:");
if (temp > 40) { alert("It is too hot outside."); }
else if (temp > 30) { alert("The Weather today is Normal."); }
else if (temp > 20) { alert("Today’s Weather is cool."); }
else if (temp > 10) { alert("OMG! Today’s weather is so Cool."); }

// Q:NO: 10. Simple Calculator
let val1 = +prompt("Enter first number:");
let val2 = +prompt("Enter second number:");
let op = prompt("Enter operation (+, -, *, /, %):");

if (op === "+") { alert(val1 + val2); }
else if (op === "-") { alert(val1 - val2); }
else if (op === "*") { alert(val1 * val2); }
else if (op === "/") { alert(val1 / val2); }
else if (op === "%") { alert(val1 % val2); }
else { alert("Invalid operator"); }
