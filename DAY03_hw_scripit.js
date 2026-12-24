// //  // even or odd checker

// // //  let a =  Number(prompt("Enter a number: "));
// // //  if(a%2==0){
// // //     console.log("Even number");
// // // //  }else{
// // // //     console.log("Odd number");
// // // //  }

// // // // //  console.log("hello");

// // // // // largest number among three nummber

// // // // // let a = Number(prompt("Enter first number: "));
// // // // // let b = Number(prompt("Enter second number: "));
// // // // // let c = Number(prompt("Enter third number: "));

// // // // // if(a>b && a>c){
// // // // //     console.log("Largest number is " + a);
// // // // // }
// // // // // else if(b>a && b>c){
// // // // //     console.log("Largest number is" + b);
// // // // // }
// // // // // else{
// // // // //     console.log("Largest number is " + c);
// // // // // }

// // // // /// grading system of a students

// // // // let marks = Number(prompt("Enter your marks: "));
// // // // if(marks>=90 && marks<=100){
// // // //     console.log("A+");
// // // // } else if (marks>=80 && marks<90){
// // // //     console.log("A");
// // // // } else if (marks>=70 && marks<80){
// // // //     console.log("B+");
// // // // } else if (marks>=60 && marks<70){
// // // //     console.log("B");
// // // // } else if (marks>=40  && marks<60){
// // // //     console.log("C");
// // // // }   else if (marks <40){
// // // //     console.log("Fail");
// // // // }

// // // // // multiplication table of a number
// // // // let num = Number(prompt("Enter a number:"))
// // // // let multiple;
// // // // console.log("The multiple of num is given below");

// // // // for (let i = 1; i <= 10; i++) {
// // // //     multiple = num *i;
// // // //     console.log(`${num} x ${i} = ${multiple}`);
// // // // }

// // // // sum of natural number form 1 to n nummber using while loop

// // // let number = Number(prompt("Enter a positive interger:"));
// // // let i = 1;
// // // let sum = 0;
// // // while (i <= number) {
// // //     sum+=i;
// // //     i++;
// // // // }
// // // // console.log(`the sum of first natural number from 1 to ${number} is ${sum}`);



// reverse number 
let num = 12345;
let reversed =0;
let rem;
let digit;
while (num >0) {
     digit = num % 10;
    reversed = reversed * 10 + digit;
     num = Math.floor(num / 10);
}
console.log(reversed);


// // // // print form 1 to 50 and count how many odd and even are ther  using for loop
// // // let even = 0;
// // // let odd = 0;
// // // for (let i = 1; i <= 50 ; i++) {
// // //     console.log(i);

// // //     if ( i % 2 == 0 ) {
// // //         even++;

// // //     }else{
// // //         odd++

// // //     }

// // // }
// // //    console.log(` there are  ${even} number of even number from 1  to 50  `);
// // //     console.log(` there are  ${odd} number of odd number from 1  to 50  `);

// // // factorial using do while loop
// // let num = Number(prompt("Enter positive number :"));
// // let tempNum = num;
// // let fact = 1;
// // if(num >0) {
// //     do {
// //         fact*=tempNum;
// //         tempNum--;
// //     } while ( tempNum > 0);
// //     console.log(`the factorial of ${num} is ${fact}`);

// // } else {
// //     console.log("Please! Enter a positive number");

// // }

// // prime number checker

// let num = Number(prompt("Enter a number:"));
// let count = 0;

// for (let i = 1; i <= num; i++) {
//     if (num % i == 0) {
//         count++;
//     }
// }

// if (count == 2) {
//     console.log(`${num} is a Prime Number`);
// } else {
//     console.log(`${num} is not a Prime Number`);
// }

//Number Guessing Game: Set a secret number in your program. Ask the user to guess the number repeatedly using a "while" or "do-while" loop. Display appropriate messages:
// let secretNumber = 70;
// let guessNumber;

// while (secretNumber !== guessNumber) {
//   guessNumber = Number(prompt("Enter a number form 1 to 100:"));
//   if (guessNumber < secretNumber) {
//     console.log("too low");
//   } else if (guessNumber > secretNumber) {
//     console.log("to high");
//   } else {
//     console.log("Congratulations! You guessed it.");
//   }
// }
