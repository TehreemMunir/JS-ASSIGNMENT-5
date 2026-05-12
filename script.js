var output = document.getElementById("output");
var results = "";

// 1 & 2. Basic Arithmetic
var a = 10, b = 5;
results += `Addition: ${a + b} <br>`;
results += `Subtraction: ${a - b} <br>`;
results += `Multiplication: ${a * b} <br>`;
results += `Division: ${a / b} <br>`;
results += `Modulus: ${a % b} <br><hr>`;

// 3. Increment/Decrement
var count = 10;
count++;
count--;
results += `Increment/Decrement: ${count} <br><hr>`;

// 4. Movie Ticket Cost
var ticketPrice = 600, tickets = 5;
results += `Total Movie Cost: ${ticketPrice * tickets} PKR <br><hr>`;

// 5. Multiplication Table (for 5)
var num = 5;
results += `Table of 5: ${num*1}, ${num*2}, ${num*3}, ${num*4}, ${num*5} <br><hr>`;

// 6. Temperature Converter
var celsius = 25;
var fahrenheit = (celsius * 9/5) + 32;
results += `${celsius}°C is ${fahrenheit}°F <br><hr>`;

// 7. Shopping Cart
var item1 = 100, item2 = 200, tax = 0.05;
var total = (item1 + item2) * (1 + tax);
results += `Cart Total (inc tax): ${total} <br><hr>`;

// 8. Percentage
var obtained = 420, totalMarks = 500;
results += `Percentage: ${(obtained / totalMarks) * 100}% <br><hr>`;

// 9. Currency Converter (USD to PKR)
var usd = 10, rate = 278;
results += `${usd} USD is ${usd * rate} PKR <br><hr>`;

// 10. Multiple Operations
var complex = (10 + 5) * 2 / 3 % 4;
results += `Complex Expression Result: ${complex} <br><hr>`;

// 11. Age Calculator
var currentYear = 2026, birthYear = 2000;
results += `Age: ${currentYear - birthYear} <br><hr>`;

// 12. Circle (Radius = 7)
var r = 7, pi = 3.14159;
results += `Circumference: ${2 * pi * r} <br> Area: ${pi * r * r}`;

output.innerHTML = results;