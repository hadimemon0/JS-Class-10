// Functions
// type of programming
// 1) procedural programming

// let a = 7;
// a= 6;
// console.log(a);



// Fucntional Programming
// block of code -- repeat (different value)
// engine - particaular task perform

// parameter --- variables
// arguements --- values

// Types of Functions

// Declaration 
// Function declaration

// 1) Named Function
// function greet(paramenter(varaibles)){
    // block of code
    // code statement
// }
// funtional call
// greet(arg)

// function greet(name){
//     console.log(`Hello ${name}`);
// }
// console.log(grehnet('ALi'));



// sum of two numbers
// function sum(a,b){
//     console.log(a+b);
//     // returning the value
//     // function always returns value at the end
    
// }
// console.log(sum(50,10));




function sum(a,b){
    console.log("console output",a+b);
    return a+b;
}
sum(50,10)

function checkEvenOdd(num) {
    if (num % 2 === 0) {
        console.log("Even");
    } else {
        console.log("Odd");
    }
}

const userInputEvenOdd = prompt("Please enter a number to check even or odd:");

const numberEvenOdd = parseInt(userInputEvenOdd, 10);

if (!isNaN(numberEvenOdd)) {
    checkEvenOdd(numberEvenOdd);
} else {
    console.log("Invalid input. Please enter a valid number.");
}


const userInputSqrt = prompt("Please enter a number to calculate its square root:");
const numberSqrt = parseFloat(userInputSqrt);

if (isNaN(numberSqrt) || numberSqrt < 0) {
    console.log("Invalid input. Please enter a non-negative number.");
} else {
    const result = Math.sqrt(numberSqrt);
    console.log(`The square root of ${numberSqrt} is: ${result}`);
}




const userInputSign = prompt("Please enter a number to check if it is positive, negative, or zero:");
const numberSign = parseFloat(userInputSign);

if (numberSign > 0) {
    console.log("Positive");
} else if (numberSign < 0) {
    console.log("Negative");
} else if (numberSign === 0) {
    console.log("Zero");
} else {
    console.log("Invalid input. Please enter a valid number.");
}




function findMax(a, b) {
    return (a > b) ? a : b;
}

const input1 = prompt("Please enter the first number to compare which number is greater:");
const input2 = prompt("Please enter the second number to compare which number is greater:");

const num1 = parseFloat(input1);
const num2 = parseFloat(input2);

if (isNaN(num1) || isNaN(num2)) {
    console.log("Invalid input. Please enter two valid numbers.");
} else {
    const maxNumber = findMax(num1, num2);
    console.log(`The larger number is: ${maxNumber}`);
}




const userInputTable = prompt("Please enter a number to print its multiplication table:");
const numberTable = parseFloat(userInputTable);

if (isNaN(numberTable)) {
    console.log("Invalid input. Please enter a valid number.");
} else {
    for (let i = 1; i <= 10; i++) {
        console.log(`${numberTable} x ${i} = ${numberTable * i}`);
    }
}
