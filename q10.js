/**
 * JavaScript Concise Arrow Functions Examples
 */

console.log("--- 10a) One-line arrow function for addition ---");

// Normal function (for context)
/*
function add(a, b) {
  return a + b;
}
*/

// One-line arrow function (implicit return):
const add = (a, b) => a + b;

console.log(`Sum of 5 and 3: ${add(5, 3)}`);
// Expected Output: Sum of 5 and 3: 8


console.log("\n--- 10b) One-line arrow function returning boolean status ---");

// The expression 'age >= 18' evaluates to either true or false, which is implicitly returned.
const isAdult = (age) => age >= 18;

console.log(`Is 25 an adult? ${isAdult(25)}`);
console.log(`Is 16 an adult? ${isAdult(16)}`);

// Expected Output:
// Is 25 an adult? true
// Is 16 an adult? false


console.log("\n--- 10c) One-line arrow function for doubling a number ---");

// Multiplies the input number by 2 and returns it implicitly
const double = (number) => number * 2;

console.log(`Double of 10 is: ${double(10)}`);
console.log(`Double of 4.5 is: ${double(4.5)}`);

// Expected Output:
// Double of 10 is: 20
// Double of 4.5 is: 9
