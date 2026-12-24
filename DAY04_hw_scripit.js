// 2ate a function named greet() that displays "Welcome to JavaScript Programming!"
//  using console.log(). 
//  (Without parameter, Without return value)


function greet(){
    console.log("Welcome to JavaScript Programming!");
}

greet();

// 2. Addition of Two Numbers: Create a function named add() that takes two numbers as parameters and #
// displays their sum. (With parameters, Without return value)
function add(a,b) {
    console.log(a+b);
}

let x = 10;
let y = 20;
add(x,y);


//  3)Square of a Number: Create a function named square() that takes a number as a parameter and returns its square
//  . Display the returned value. (With parameter, With return value)

function square(num) {
    return num*num;
}

let a = 5;
console.log(square(a));


// 4)Even or Odd: Create a function named checkEvenOdd() that takes a number as a parameter and returns whether 
// the number is even or odd. (With parameter, With return value)
function checkEvenOdd(num) {
    if (num % 2 == 0) {
        return "even"
    } else {
        return "odd"
    }
}
let numbers = 3;
console.log(checkEvenOdd(numbers));


// 5)Largest of Two Numbers: Create a function named findLargest() that takes two numbers as parameters
// and returns the largest number. (With parameters, With return value)

function findLargest(a, b) {
  if ( a > b) {
    return `largest among two number ${a} and ${b} is ${a}`
  } else {
     return `largest among two number ${a} and ${b} is ${b}`
  }
}

let num1  = 10;
let num2 = 20;
console.log(findLargest(num1,num2));

// 6. Factorial: Create a function named factorial() that takes a number as a parameter, calculates its factorial, 
// and returns the result. (With parameter, With return value)

function Factorial(number) {
    let fact = 1;
    let result;
    for (let i = 1; i <= number; i++) {
        result =fact*=i
}
return `The factorial of ${number} is ${result}`
}


console.log(Factorial( a = 5));


// 7) Multiplication Table: Create a function named printTable() that takes a number as a parameter
//  and prints its multiplication table from 1 to 10. (With parameter, Without return value)

function printTable(number) {
    let result;
    for (let i = 1; i <=10; i++) {
        result = number * i;
        console.log(`${number} x ${i}  = ${result}`);
    }
}

printTable(5);
