// Objects Utility Methods
// Object.keys()  - returns all the keys of an object as an array

let students = {
  name: "Alice",
  age: 20,
  grade: "A",
};

// console.log(Object.keys(students)); // Output: ['name', 'age', 'grade']
// console.log(Object.values(students));
// console.log(Object.entries(students));

// Object.hasOwn() - checks if an object has a specific property
// console.log(Object.hasOwn(students, 'name')); // Output: true
// console.log(Object.hasOwn(students, 'address')); // Output: false

// Object.assign() - copies properties into another object
// let b = { b: 3, c: 4 };

// Object.assign(students, b);
// console.log(b);

// console.log(students); // Output: { name: "Alice", age: 20, grade: "A", b: 3, c: 4 }

// Object.freeze() - prevents modification of an object
// Object.freeze(students);
// students.age = 25;
// console.log(students); // Output: { name: "Alice", age: 20, grade: "A", b: 3, c: 4 }

// date concpet
// let date = new Date();
// console.log(date.getFullYear());

// looping through object properties

// for in loop 
// for (let key in students) {
//   const element = students[key];
//   console.log(key , element);
// }

// -give index of the key
// for (const i in Object.keys(students)) {
//     console.log(i)
// }


// // destructuring  
// const { name, age, grade } = students;
// console.log(name, age, grade);


// // CW
// let car = {
//     first:{
//         name:"toyota",
//     },
//     second:{
//         name:"honda",
//     },
// }

// for (let key in car) {
//     console.log(car[key]);
//     car[key].name = car[key].name + " brand";
//     console.log(car[key].name);
// }