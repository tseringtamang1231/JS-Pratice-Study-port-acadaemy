// // ATM SYSTEM LOGIC
// let balance = 0; // global varibale used in every scope

// console.log(balance);

// // deposit
// function depositBalance() {
//   let amount = Number(prompt("Enter your deposit amount:")); // these variables are local so we canot use this variables
//   if (isNaN(amount) || amount < 0) {
//     // outisde the function
//     console.log("Please enter a valid amount");
//   } else {
//     balance += amount;
//     console.log("Amount deposited succesfullly ");
//   }
// }

// //withdraw
// function withDrawBalance() {
//   let amount = Number(prompt("Enter your Withdraw amount:"));
//   if (isNaN(amount) || amount < 0) {
//     console.log("Please enter a valid amount");
//   } else if (amount > balance) {
//     console.log("Insufficient balance");
//   } else {
//     balance -= amount;
//     console.log("Amount withdraw succesfullly ");
//     console.log(`Your remaninig balance is ${balance}`);
//   }
// }
// // check balance
// function currentBalance() {
//   console.log(`Your current balance is ${balance}`);
// }

// // depositBalance();
// // withDrawBalance();
// console.log("1, deposit");
// console.log("2, withdraw");
// console.log("3, check balance");
// console.log("4, exit");

// let choice;
// while(choice !== 4){
//     choice = Number(prompt("Enter your choice: 1. Deposit 2. Withdraw 3. Check Balance 4. Exit"));
// switch (choice) {
//   case 1: {
//     depositBalance()
//     break;
//   }
//   case 2: {
//     withDrawBalance()
//     break;
//   }
//   case 3: {
//     currentBalance()
//     break;
//   }
//   case 4: {
//     console.log("Thank you for using our ATM service");
//     break;
//   }
//   default:
//     console.log("Invalid choice");
//     break;
// }
// }



