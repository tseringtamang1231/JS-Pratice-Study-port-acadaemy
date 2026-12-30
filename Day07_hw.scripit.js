// question 1. Create a product object with name, price and category.
// Perform the following operations:
// 1. Add a brand property.
// 2. Update the price.
// 3. Change the category.
// 4. Delete the brand property.
// 5. Print the final object.
// const product = {
//   name: "Laptop",
//   price: 200000,
//   category: "Mid level",
// };

// // 1. Add a brand property
// product.brand = "MacBook Air M4";

// // 2. Update the price
// product.price = 280000;

// // 3. Change the category
// product.category = "High level";

// // 4. Delete the brand property
// delete product.brand;

// // 5. Print the final object
// console.log(product);

// question 2: Property Checking

// Create a book object with title, author and price.

// Check whether the object contains the properties author, publisher and price.
const book = {
  title: "ABC",
  author: "tsering",
  price: 1000,
};
// console.log(Object.hasOwn(book, "author"));
// console.log(Object.hasOwn(book, "publisher"));
// console.log(Object.hasOwn(book, "price"));

// question 3: Rectangle Calculator

// Create a rectangle object with length and breadth.

// Create two methods:
// - calculateArea() returns the area.
// - calculatePerimeter() returns the perimeter.

const rectangle = {
  length: 5,
  breadth: 10,
  area: function calculateArea() {
    return this.length * this.breadth;
  },
  perimeter: function calculatePerimeter() {
    return 2 * (this.length + this.breadth);
  },
};
console.log(rectangle.area());
console.log(rectangle.perimeter());

// question 4: Display Keys and Values

// Create a mobile object with brand, model, price and color.

// Use a for...in loop to display the output in this format:
// brand: Samsung
// model: Galaxy S24
// price: 90000
// color: Black


// const mobile ={
//     brand:"iphone",
//     model:16,
//     price:160000,
//     color:"Blue",
// }
// for (const key in mobile) {   
// console.log(key,":",mobile[key]);
// }