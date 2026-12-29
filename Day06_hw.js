// # JavaScript Assignment: Objects
// ### Questions
// 1. Student Information
// Create an object named student with the following properties:
// - name
// - age
// - address
// - course
// - semester
// Display all the properties and their values using console.log().
// let student = {
//     name:"Ram",
//     age: 32,
//     address:"Kathmandu",
//     course:"UI/UX Designer",
//     semester:4
// }
// console.log(student);

// 2. Update Object Properties
// Create an object named mobile with the following properties:
// - brand
// - model
// - price
// - color
// Perform the following operations:
// - Display the original mobile information.
// - Change the price of the mobile.
// - Update its color.
// - Add a new property named storage.
// - Display the updated object.

// let mobile = {
//     brand: "Iphone",
//     model: "18 pro max",
//     price : 300000,
//     color:"Sky Blue"
// }
// console.log(mobile);
// mobile.price = 280000;
// mobile.color = "black";
// mobile.storage = "124 GB"
// console.log(mobile);


// 3. Calculate Employee Salary
// Create an object named employee with the following properties:
// - name
// - basicSalary
// - bonus
// - tax
// Calculate the final salary using the formula:
// Final Salary = Basic Salary + Bonus - Tax
// Display the employee's name and final salary.

// let employee = {
//     name:"Hari",
//     basicSalary:18000,
//     bonus:5000,
//     tax:2000,
//     finalSalary: function FinalSalary(){
//         let final_Salary = this.basicSalary + this.bonus - this.tax;
//         return `The employee's ${this.name} and final salary is ${final_Salary}`
//     }
// }
// console.log(employee.finalSalary());

// 4. Create an Object with a Metho
// Create an object named person with the following properties:
// - firstName
// - lastName
// - age
// Add a method named getFullName() inside the object that returns the person's full name.
// Call the method and display the full name.

// let person  = {
//     firstName:"Ram",
//     LastName:"kumar",
//     age:18,
//     FullName: function getFullName(){
//         return `the person's full name is ${this.firstName} ${this.LastName}`
//     }

// }
// console.log(person.FullName());

// 5. Product Shopping Information
// Create an object named product with the following properties:
// - productName
// - price
// - quantity
// Perform the following operations:
// - Display the product name and price.
// - Calculate and display the total price (price × quantity).
// - Update the quantity.
// - Calculate and display the updated total price.
// ### Important Instructions
// - Use object literals ({}) to create objects.
// - Practice both dot notation and bracket notation to access properties.
// - Use this keyword wherever necessary.
// - Use console.log() to display the results.
// - Do not use arrays or classes for this assignment.

let product  = {
    productName:"Shoes",
    price:10000,
    quantity:10,

}
console.log(`The product name is ${ product.productName} and price is ${product["price"]}`);
let total_price = product.price * product.quantity;
console.log("The total price is",total_price);
product.quantity= 4;
total_price = product.price * product.quantity;
console.log("The total price is",total_price);
