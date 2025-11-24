/**
 * JavaScript Spread, Rest & Arrays Examples
 */

console.log("--- 7a) Add elements to an array using spread ---");

const nums = [1, 2, 3];

// Create a new array, spread the original 'nums', and add the new elements
const newNums = [...nums, 4, 5];

console.log('Original array:', nums);
console.log('New array:', newNums);
// Expected Output: New array: [ 1, 2, 3, 4, 5 ]


console.log("\n--- 7b) Combine two arrays using spread ---");

const a = ["x", "y"];
const b = ["z", "w"];

// Create a new array and spread both arrays into it
const combinedArray = [...a, ...b];

console.log('Array A:', a);
console.log('Array B:', b);
console.log('Combined array:', combinedArray);
// Expected Output: Combined array: [ 'x', 'y', 'z', 'w' ]


console.log("\n--- 7c) Use rest operator in a function to collect arguments into an array ---");

// The rest operator (...names) collects all individual arguments into an array called 'names'
function printNames(...names) {
  // 'names' is now a standard JavaScript array
  return names;
}

// Test case with multiple arguments
const namesArray = printNames("A", "B", "C", "D");
console.log('Returned array of names:', namesArray);

// Test case with just one argument
const singleNameArray = printNames("John");
console.log('Returned array of a single name:', singleNameArray);

