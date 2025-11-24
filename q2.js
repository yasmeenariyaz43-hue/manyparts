/**
 * JavaScript Arrow Functions and 'this' keyword Examples
 */

console.log("--- 2a) Convert normal function to arrow function ---");

// Original function:
// function square(n) {
//   return n * n;
// }

// Arrow function version (concise syntax):
const square = (n) => n * n;

console.log(`Square of 5 is: ${square(5)}`);
// Expected Output: Square of 5 is: 25


console.log("\n--- 2b) Arrow functions and 'this' (logs undefined) ---");

const objBroken = {
  value: 50,
  // Arrow functions inherit 'this' from the surrounding global scope, not the 'objBroken' scope.
  test: () => console.log(`this.value is: ${this.value}`)
};

console.log("Calling objBroken.test():");
objBroken.test();
// Expected Output: this.value is: undefined (because 'this' points globally)


console.log("\n--- 2c) Fix 'this' using a normal function method ---");

const objWorking = {
  value: 50,
  // Use a concise method definition (ES6 syntax) for object methods.
  // Normal functions bind 'this' to the object they are called on.
  test() {
    console.log(`this.value is: ${this.value}`);
  }
};

console.log("Calling objWorking.test():");
objWorking.test();
// Expected Output: this.value is: 50
