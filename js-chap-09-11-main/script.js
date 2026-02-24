//chap 09-11: User input and conditional statements
//question no 1
var city = prompt("Enter your city name:");
if (city.toLowerCase() === "karachi") {
    alert("Welcome to the city of lights!");
} else {
    alert("Welcome to " + city + "!");
}

//Question no 2
var gender = prompt("Enter your gender (male or  female):");
if (gender.toLowerCase() === "male") {
    alert("Good Morning Sir.");
} else if (gender.toLowerCase() === "female") {
    alert("Good Morning Ma'am.");
} else {
    alert("Good Morning!");
}

//question no 03
var trafficSignal = prompt("Enter the traffic signal color (red, yellow, green):");
if (trafficSignal.toLowerCase() === "red") {
    alert("Must Stop!");
} else if (trafficSignal.toLowerCase() === "yellow") {
    alert("Ready to move!");
} else if (trafficSignal.toLowerCase() === "green") {
    alert("Move now!");
} else {
    alert("Invalid traffic signal color!");
}

//question no 4
var fuel = parseFloat(prompt("Enter the remaining fuel in liters:"));
if (fuel < 0.25) {
    alert("Please refill the fuel in your car!");
} else {
    alert("You have enough fuel.");
}

//question no 5
var a = 4;
if (++a === 5) {
    alert("given condition for variable a is true");
} else {
    alert("given condition for variable a is false");
}
var b = 82;
if (b++ === 83) {
    alert("given condition for variable b is true");
} else {
    alert("given condition for variable b is false");
}
var c = 12;
if (c++ === 13) {
    alert("condition 1 is true");
} else {
    alert("condition 1 is false");
}
if (c === 13) {
    alert("condition 2 is true");
} else {
    alert("condition 2 is false");
}
if (++c < 14) {
    alert("condition 3 is true");
} else {
    alert("condition 3 is false");
}
if (c === 14) {
    alert("condition 4 is true");
}
if (true) {
    alert("True");
}
if (false) {
    alert("False");
}
if ("car" < "cat") {
    alert("car is smaller than cat");
}

//question no 6
//obtained marks
document.write("<h1>Marks Sheet</h1>");
document.write("<br>");
var firstSubjectObtainedMarks = +parseFloat(prompt("Enter obtained marks for first subject:"));
var secondSubjectObtainedMarks = +parseFloat(prompt("Enter obtained marks for second subject:"));
var thirdSubjectObtainedMarks = +parseFloat(prompt("Enter your third subject obtained marks???"));

//totalmarks
var firstsubtotalmarks = +parseFloat(prompt("Enter total marks for first subject:"));
var secondsubtotalmarks = +parseFloat(prompt("Enter total marks for second subject:"));
var thirdsubtotalmarks = +parseFloat(prompt("Enter total marks for third subject:"));

//total
var obtainedMarks = firstSubjectObtainedMarks + secondSubjectObtainedMarks + thirdSubjectObtainedMarks;
var totalMarks = firstsubtotalmarks + secondsubtotalmarks + thirdsubtotalmarks;
var percentage = (obtainedMarks/totalMarks) * 100;

var grade;
var remarks;
if (percentage >= 80) {
    grade = "A-one";
    remarks = "Excellent";
} else if (percentage >= 70) {
    grade = "A";
    remarks = "Good";
} else if (percentage >= 60) {
    grade = "B";
    remarks = "You need to improve";
} else {
    grade = "Fail";
    remarks = "Sorry";
}
document.write("Total Marks: " + totalMarks + "<br>");
document.write("Marks Obtained: " + obtainedMarks + "<br>");
document.write("Percentage: " + percentage.toFixed(2) + "%<br>");
document.write("Grade: " + grade + "<br>");
document.write("Remarks: " + remarks);

//question no 7
var secretNumber = 10;
var usersecretnumber = parseFloat(prompt("Enter a secret number between (1-10):"));
if(secretNumber === usersecretnumber ) {
    alert("Bingo! Correct answer.");
} else if (usersecretnumber === secretNumber + 1 || usersecretnumber === secretNumber - 1) {
    alert("Close enough to the correct answer.");
} else {
    alert("Wrong answer. Try again!");
}

//question no 8
var number = parseFloat(prompt("Enter a number to check if it's divisible by 3:"));
if (number % 3 === 0) {
    alert(number + " is divisible by 3.");
} else {
    alert(number + " is not divisible by 3.");
}

//question no 9
var number = parseFloat(prompt("Enter a number to check if it's even or odd:"));
if (number % 2 === 0) {
    alert(number + " is an even number.");
} else {
    alert(number + " is an odd number.");
}

//question no 10
var temperature = parseFloat(prompt("Enter the temperature:"));
if (temperature > 40) {
    alert("It is too hot outside.");
} else if (temperature > 30) {
    alert("The Weather today is Normal.");
}   else if (temperature > 20) {
    alert("Today's Weather is cool.");
} else if (temperature > 10) {
    alert("OMG! Today's weather is so Cool.");
}

//question no 11
var firstNumber = parseFloat(prompt("Enter the first number:"));
var secondNumber = parseFloat(prompt("Enter the second number:"));
var operator = prompt("Enter an operator (+, -, *, /, %):");
var result;
if (operator === "+") {
    result = firstNumber + secondNumber;
}
else if(operator === "-") {
    result = firstNumber - secondNumber;
}else if(operator === "*") {
    result = firstNumber * secondNumber;
}else if(operator === "/") {
    result = firstNumber / secondNumber;
}else if(operator === "%") {
    result = firstNumber % secondNumber;
}
alert("The result of " + firstNumber + " " + operator + " " + secondNumber + " is: " + result);