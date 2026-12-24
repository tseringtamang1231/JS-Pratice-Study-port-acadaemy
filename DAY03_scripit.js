// switch case
// let day = "Monday";

// switch (day) {
//   case "Monday":
//     console.log("It's Monday");
//     break;
//   case "Tuesday":
//     console.log("It's Tuesday");
//     break;
//   case "Wednesday":
//     console.log("It's Wednesday");
//     break;
//   case "Thursday":
//     console.log("It's Thursday");
//     break;
//   case "Friday":
//     console.log("It's Friday");
//     break;
//   case "Saturday":
//     console.log("It's Saturday");
//     break;
//   case "Sunday":
//     console.log("It's Sunday");
//     break;
//   default:
//     console.log("Invalid day");
// }

// /// loop
// for (let i = 0; i < 5; i++) {
//   console.log(i);
//   continue;
// }

// continue -vs break
// break directly break huxa true bhaye si
// tara continue le  skip garxa true bhaye si

//while loop
// let a =10 ;  //inilization
// while (a ) {   // condtition
//     console.log("Hello"); // statement
//     // a++ // increment
//     break;
// }

/// do while loop

// do {
//   let a = 10; //inilization
//   a++;
// } while (a < 10); // condition


let a = Number(prompt("Enter a number: "));
let fact = 1;
while(a>0){
    fact *=a;
    a--;
}
console.log(`the factorial of ${a} is ${fact}`);
