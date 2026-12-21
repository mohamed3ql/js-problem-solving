/* JavaScript Challenges - 20 exercises
   Every answer runs in order when the page loads, one prompt after another.
   Answers print to the browser console. */

// 1. Personalized Greeting
let userName = prompt("Enter your name:");
let userAge = Number(prompt("Enter your age:"));

let currentYear = new Date().getFullYear();
let birthYear = currentYear - userAge;

console.log(
  "Hello " + userName + "! You are " + userAge + " years old and you were born around " + birthYear
);

// 2. Currency Converter
let egp = Number(prompt("Enter amount in EGP:"));
let usd = egp / 47.22;
let eur = egp / 54.35;
let gbp = egp / 61.95;

console.log(
  egp + " EGP = $" + usd.toFixed(2) + " USD, €" + eur.toFixed(2) + " EUR, £" + gbp.toFixed(2) + " GBP"
);

// 3. Even or Odd Checker
let number = Number(prompt("Enter a number:"));

if (number % 2 === 0) {
  console.log(number + " is an even number");
} else {
  console.log(number + " is an odd number");
}

// 4. Time of Day Greeting
let hour = 14;

if (hour >= 0 && hour <= 11) {
  console.log("Good morning!");
} else if (hour >= 12 && hour <= 17) {
  console.log("Good afternoon!");
} else {
  console.log("Good evening!");
}

// 5. Average Score Calculator
let score1 = Number(prompt("Enter score 1:"));
let score2 = Number(prompt("Enter score 2:"));
let score3 = Number(prompt("Enter score 3:"));

let average = (score1 + score2 + score3) / 3;
let status = average >= 50 ? "Pass" : "Fail";

console.log("Average: " + average.toFixed(2) + ", Status: " + status);

// 6. Simple Calculator
let num1 = Number(prompt("Enter first number:"));
let num2 = Number(prompt("Enter second number:"));
let operator = prompt("Enter operator (+, -, *, /):");

let result;

switch (operator) {
  case "+":
    result = num1 + num2;
    break;
  case "-":
    result = num1 - num2;
    break;
  case "*":
    result = num1 * num2;
    break;
  case "/":
    result = num1 / num2;
    break;
  default:
    result = "Invalid operator";
}

console.log(num1 + " " + operator + " " + num2 + " = " + result);

// 7. Multiplication Table
let tableNumber = Number(prompt("Enter a number:"));

for (let i = 1; i <= 10; i++) {
  console.log(tableNumber + " x " + i + " = " + tableNumber * i);
}

// 8. Even Numbers Printer
for (let i = 2; i <= 10; i += 2) {
  console.log(i);
}

// 9. Factorial Calculator
let factorial = 1;

for (let i = 5; i >= 1; i--) {
  factorial = factorial * i;
}

console.log(factorial);

// 10. Smallest Integer Finder
let n = 1;

while (n * n <= 50) {
  n++;
}

console.log(n);

// 11. Value Swapper
let firstNumber = Number(prompt("Enter first number:"));
let secondNumber = Number(prompt("Enter second number:"));

firstNumber = firstNumber + secondNumber; // sum of both
secondNumber = firstNumber - secondNumber; // first value
firstNumber = firstNumber - secondNumber; // second value

console.log("After Swapping: num1=" + firstNumber + ", num2=" + secondNumber);

// 12. Movie Access Checker
let age = Number(prompt("Enter your age:"));
let ticketAnswer = prompt("Do you have a ticket? (yes / no):");
let hasTicket = Boolean(ticketAnswer === "yes");

let canEnter = age >= 18 || hasTicket;

console.log("Access granted: " + canEnter);

// 13. Largest Number Finder
let a = Number(prompt("Enter first number:"));
let b = Number(prompt("Enter second number:"));
let c = Number(prompt("Enter third number:"));

let largest;

if (a >= b) {
  if (a >= c) {
    largest = a;
  } else {
    largest = c;
  }
} else {
  if (b >= c) {
    largest = b;
  } else {
    largest = c;
  }
}

console.log("Largest number is: " + largest);

// 14. Salary Calculator
let hours = Number(prompt("Enter hours worked:"));
let rate = Number(prompt("Enter hourly rate:"));

let regularHours = hours > 40 ? 40 : hours;
let overtimeHours = hours > 40 ? hours - 40 : 0;

let regularPay = regularHours * rate;
let overtimePay = overtimeHours * rate * 1.5;
let totalPay = regularPay + overtimePay;

console.log("Regular: $" + regularPay + ", Overtime: $" + overtimePay + ", Total: $" + totalPay);

// 15. BMI Calculator
let weight = Number(prompt("Enter your weight in kg:"));
let height = Number(prompt("Enter your height in meters:"));

let bmi = weight / (height * height);
let category;

if (bmi < 18.5) {
  category = "Underweight";
} else if (bmi < 25) {
  category = "Normal weight";
} else if (bmi < 30) {
  category = "Overweight";
} else {
  category = "Obese";
}

console.log("BMI: " + bmi.toFixed(2) + " - " + category);

// 16. Shopping Cart Total
let amount = Number(prompt("Enter purchase amount:"));

let tax = amount * 0.1;
let discount = amount > 100 ? amount * 0.05 : 0;
let finalPrice = amount + tax - discount;

console.log(
  "Subtotal: $" + amount + ", Tax: $" + tax + ", Discount: $" + discount + ", Final: $" + finalPrice
);

// 17. ATM Simulator
let currentBalance = 500;
let operation = prompt("Choose an operation:\n1: Balance\n2: Withdraw\n3: Deposit");

switch (operation) {
  case "1":
    console.log("Your balance is: $" + currentBalance);
    break;
  case "2":
    let withdrawAmount = Number(prompt("Enter amount to withdraw:"));
    currentBalance = currentBalance - withdrawAmount;
    console.log("Withdrew $" + withdrawAmount + ". New balance: $" + currentBalance);
    break;
  case "3":
    let depositAmount = Number(prompt("Enter amount to deposit:"));
    currentBalance = currentBalance + depositAmount;
    console.log("Deposited $" + depositAmount + ". New balance: $" + currentBalance);
    break;
  default:
    console.log("Invalid operation");
}

// 18. FizzBuzz
for (let i = 1; i <= 100; i++) {
  if (i % 3 === 0 && i % 5 === 0) {
    console.log("FizzBuzz");
  } else if (i % 3 === 0) {
    console.log("Fizz");
  } else if (i % 5 === 0) {
    console.log("Buzz");
  } else {
    console.log(i);
  }
}

// 19. Star Pattern Printer
let rows = Number(prompt("Enter number of rows:"));

for (let i = 1; i <= rows; i++) {
  let line = "";

  for (let j = 1; j <= i; j++) {
    line = line + "*";
  }

  console.log(line);
}

// 20. Sum of Digits
let digitsText = prompt("Enter a number:");
let sum = 0;

for (let i = 0; i < digitsText.length; i++) {
  sum = sum + Number(digitsText[i]);
}

console.log("Sum of digits: " + sum);
