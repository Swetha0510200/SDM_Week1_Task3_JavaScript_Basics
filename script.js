
// Exercise 1: Find the sum of array elements

const numbers = [10, 20, 30, 40, 50];

let sum = 0;

for (let i = 0; i < numbers.length; i++) {
    sum = sum + numbers[i];
}

document.getElementById("output").innerHTML = `
    <h3>Exercise 1: Sum of Array Elements</h3>
    <p>Array: ${numbers.join(", ")}</p>
    <p>Total Sum: ${sum}</p>
`;



// Exercise 2: Find the largest number

const values = [25, 80, 45, 100, 60];

let largest = values[0];

for (let i = 1; i < values.length; i++) {
    if (values[i] > largest) {
        largest = values[i];
    }
}

document.getElementById("output").innerHTML += `
    <hr>
    <h3>Exercise 2: Largest Number</h3>
    <p>Array: ${values.join(", ")}</p>
    <p>Largest Number: ${largest}</p>
`;



// Exercise 3: Remove duplicate elements

const items = [10, 20, 30, 20, 40, 10, 50];

const uniqueItems = [...new Set(items)];

document.getElementById("output").innerHTML += `
    <hr>
    <h3>Exercise 3: Remove Duplicate Elements</h3>
    <p>Original Array: ${items.join(", ")}</p>
    <p>Array Without Duplicates: ${uniqueItems.join(", ")}</p>
`;



// Exercise 4: Display student details

const student = {
    name: "Swetha",
    department: "CSBS",
    college: "VSB Engineering College",
    year: 3
};

document.getElementById("output").innerHTML += `
    <hr>
    <h3>Exercise 4: Student Details</h3>
    <p>Name: ${student.name}</p>
    <p>Department: ${student.department}</p>
    <p>College: ${student.college}</p>
    <p>Year: ${student.year}</p>
`;



// Exercise 5: Calculate total marks

const marks = {
    English: 85,
    Mathematics: 90,
    ComputerScience: 95,
    Physics: 80
};

let totalMarks = 0;

for (let subject in marks) {
    totalMarks += marks[subject];
}

document.getElementById("output").innerHTML += `
    <hr>
    <h3>Exercise 5: Total Marks</h3>
    <p>English: ${marks.English}</p>
    <p>Mathematics: ${marks.Mathematics}</p>
    <p>Computer Science: ${marks.ComputerScience}</p>
    <p>Physics: ${marks.Physics}</p>
    <p><strong>Total Marks: ${totalMarks}</strong></p>
`;



// Exercise 6: Add two numbers using a function

function addNumbers(a, b) {
    return a + b;
}

let number1 = 25;
let number2 = 15;

let result = addNumbers(number1, number2);

document.getElementById("output").innerHTML += `
    <hr>
    <h3>Exercise 6: Addition Using Function</h3>
    <p>First Number: ${number1}</p>
    <p>Second Number: ${number2}</p>
    <p>Sum: ${result}</p>
`;



// Exercise 7: Check whether a number is even or odd

function checkEvenOdd(number) {
    if (number % 2 === 0) {
        return "Even";
    } else {
        return "Odd";
    }
}

let testNumber = 24;

let answer = checkEvenOdd(testNumber);

document.getElementById("output").innerHTML += `
    <hr>
    <h3>Exercise 7: Even or Odd</h3>
    <p>Number: ${testNumber}</p>
    <p>Result: ${answer}</p>
`;


// Exercise 8: Change webpage text

function changeText() {
    document.getElementById("message").innerHTML =
        "Text changed successfully using JavaScript DOM!";
}

document.getElementById("output").innerHTML += `
    <hr>
    <h3>Exercise 8: Change Webpage Text</h3>
    <p id="message">Hello! Welcome to JavaScript.</p>
    <button onclick="changeText()">Change Text</button>
`;



// Exercise 9: Change background colour

function changeBackground() {
    document.body.style.backgroundColor = "#d6f5e3";
}
 
document.getElementById("output").innerHTML += `
    <hr>
    <h3>Exercise 9: Change Background Colour</h3>
    <button onclick="changeBackground()">Change Background</button>
`;



// Exercise 10: Simple To-Do List

function addTask() {

    let taskInput = document.getElementById("taskInput");

    let task = taskInput.value.trim();

    if (task === "") {
        alert("Please enter a task!");
        return;
    }

    let listItem = document.createElement("li");

    listItem.textContent = task;

    document.getElementById("taskList").appendChild(listItem);

    taskInput.value = "";
}
