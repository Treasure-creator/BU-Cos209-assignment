// VARIABLES
// ES6 introduced let and const for better variable handling.
// var -> function scoped, can be re-declared
// let -> block scoped, can be updated but not re-declared
// const -> block scoped, cannot be updated or re-declared

var x = 10;  // re-declaration allowed
let y = 20;  // block scoped
const z = 30; // fixed value, cannot change
console.log(x, y, z);
