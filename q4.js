/**
 * JavaScript Destructuring and Optional Chaining Examples
 */

console.log("--- 4a) Array Destructuring ---");

const arr = [10, 20, 30];

// 'a' gets the first element, 'b' gets the second
const [a, b] = arr;

console.log(`Value of a: ${a}`);
console.log(`Value of b: ${b}`);
// Expected Output:
// Value of a: 10
// Value of b: 20


console.log("\n--- 4b) Object Destructuring ---");

const laptop = { brand: "Dell", ram: "8GB" };

// 'brand' variable gets the value of the 'brand' property
const { brand } = laptop;

console.log(`The laptop brand is: ${brand}`);
// Expected Output: The laptop brand is: Dell


console.log("\n--- 4c) Optional Chaining for safe nested access ---");

const info = {}; // 'info' exists, but has no 'details' property

// The ?. operator safely checks if 'details' exists before trying to access 'model'.
// If 'details' is null or undefined, the expression returns undefined (no error).
const model = info.details?.model;

console.log(`The model is: ${model}`);

// Expected Output: The model is: undefined
// (The code runs without crashing)
