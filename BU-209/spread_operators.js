// SPREAD OPERATOR
// The spread operator (...) expands arrays or objects into individual elements.

const arr1 = [1, 2];
const arr2 = [...arr1, 3, 4];  // copies arr1 and adds more elements
console.log(arr2); // [1, 2, 3, 4]

const obj1 = { name: "John" };
const obj2 = { ...obj1, age: 25 };  // copies obj1 and adds new property
console.log(obj2); // { name: "John", age: 25 }
