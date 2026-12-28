// function hello() {
//   console.log("Hello, World!");
// }

// // arrow function
// // syntax
// // varibale =  () =>{}
// let result = (a, b) => {
//   return a + b;
// };
// // console.log(result(5,7));

// // new key board > it create new object
// let a = "hello";
// let b = new String("hello");
// let c = { 1: "hello", 2: "world", tsering: "!" };
// //retrive
// // bracket notation
// // console.log(c[3]);
// // dot notation
// console.log(c.tsering);
// // console.log(c.2);

// //assigning value
// c[3] = "new value";

// // this > who call me

// let obj = {
//   name: "tsering",
//   age: 20,
//   greet: function () {
//     console.log(`Hello, my name is ${this.name} and I am ${this.age} years old.`,);
//   },
// };
// console.log(obj.greet()); 


// // ptr 
// this is not working in arrow function  but works in normal function


// in js object is king
let num = 124.12321;
console.log(num.toFixed(0)); //  in this num is also objects because num is number and 
                            // number is also object in js so we can use methods on it
//object literals 
let obj1 = {
  name: "tsering",
  age: 20,
}
let obj2 = new Object({
    name: "tsering",
    age: 20,
});