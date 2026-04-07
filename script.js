
        // --- Q: NO: 1. Arithmetic Operations Display ---
        let num = 10;
        let output = "";

        output += "Value of my variable is: " + num + "<br>";
        output += "...........................................<br><br>";

        output += "The value of ++num is: " + (++num) + "<br>";
        output += "Now the value of num is: " + num + "<br><br>";

        output += "The value of num++ is: " + (num++) + "<br>";
        output += "Now the value of num is: " + num + "<br><br>";

        output += "The value of --num is: " + (--num) + "<br>";
        output += "Now the value of num is: " + num + "<br><br>";

        output += "The value of num-- is: " + (num--) + "<br>";
        output += "Now the value of num is: " + num + "<br>";

        document.getElementById("display").innerHTML = output;

        // --- Q: NO: 2nd Expression Explanation ---
        var a = 2, b = 1;
        var result = --a - --b + ++b + b--;

        document.write("<hr><h2>Q2: Expression Explanation</h2>");
        document.write("Initial a = 2, b = 1<br>");
        document.write("Expression: --a - --b + ++b + b-- <br><br>");
        document.write("Value of <b>a</b> after execution: " + a + "<br>");
        document.write("Value of <b>b</b> after execution: " + b + "<br>");
        document.write("Final <b>Result</b>: " + result + "<br>");

        // --- Q: NO: 3. User Greeting ---
        // Note: This will trigger a popup
        let userName = prompt("Please enter your name (Q3):");
        if(userName) {
            alert("Hello, " + userName + "! Welcome to our website.");
        }

        // --- Q: NO: 4. Multiplication Table ---
        document.write("<hr><h2>Q4: Multiplication Table</h2>");
        let tableInput = prompt("Enter a number for the multiplication table (Q4):", 5);
        let n = parseInt(tableInput) || 5; // Falls back to 5 if input is empty

        document.write("<h3>Table of " + n + "</h3>");
        for (let i = 1; i <= 10; i++) {
            document.write(n + " x " + i + " = " + (n * i) + "<br>");
        }

        // --- Q: NO: 5. Subject Marks & Percentage Table ---
        document.write("<hr><h2>Q5: Marks Sheet</h2>");
        let sub1 = prompt("Enter first subject name:");
        let sub2 = prompt("Enter second subject name:");
        let sub3 = prompt("Enter third subject name:");

        let totalPerSub = 100;

        let marks1 = parseInt(prompt("Enter marks for " + sub1)) || 0;
        let marks2 = parseInt(prompt("Enter marks for " + sub2)) || 0;
        let marks3 = parseInt(prompt("Enter marks for " + sub3)) || 0;

        let totalObtained = marks1 + marks2 + marks3;
        let grandTotal = totalPerSub * 3;
        let percentage = (totalObtained / grandTotal) * 100;

        document.write(`
        <table border="1">
            <tr>
                <th>Subject</th>
                <th>Total Marks</th>
                <th>Obtained Marks</th>
                <th>Percentage</th>
            </tr>
            <tr>
                <td>${sub1}</td><td>${totalPerSub}</td><td>${marks1}</td><td>${marks1}%</td>
            </tr>
            <tr>
                <td>${sub2}</td><td>${totalPerSub}</td><td>${marks2}</td><td>${marks2}%</td>
            </tr>
            <tr>
                <td>${sub3}</td><td>${totalPerSub}</td><td>${marks3}</td><td>${marks3}%</td>
            </tr>
            <tr>
                <td><b>Total</b></td><td><b>${grandTotal}</b></td><td><b>${totalObtained}</b></td><td><b>${percentage.toFixed(2)}%</b></td>
            </tr>
        </table>
        `);