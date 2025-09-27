// DESTRUCTURING
// Destructuring allows us to unpack values from arrays or objects easily.
//It makes one's code look cleaner.

const fruits = ["Apple", "Banana"];
const [first, second] = fruits;  // array destructuring
console.log(first);  // Apple

const user = { name: "Alice", age: 22 };
const { name, age } = user;  // object destructuring
console.log(name, age); // Alice 22
