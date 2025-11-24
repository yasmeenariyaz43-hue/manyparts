/**
 * JavaScript Spread Operator Array/Object Manipulation Examples
 */

console.log("--- 11a) Clone an array using spread ---");

const originalArray = [1, 2, 3, 4, 5];

// Use spread to create a new array literal with all elements of the original (shallow copy)
const clonedArray = [...originalArray];

console.log('Original:', originalArray);
console.log('Cloned:', clonedArray);

// Verify they are different objects by modifying the clone:
clonedArray.push(99);
console.log('Original after clone modified:', originalArray); // [1, 2, 3, 4, 5]
console.log('Cloned after clone modified:', clonedArray);     // [1, 2, 3, 4, 5, 99]


console.log("\n--- 11b) Add element 100 to the beginning of an array using spread ---");

const numbers = [1, 2, 3];

// Place the new element at the beginning, followed by the spread of the original array
const numbersWithStart = [100, ...numbers];

console.log('Original array:', numbers);
console.log('Array with 100 at start:', numbersWithStart);

// Expected Output: Array with 100 at start: [ 100, 1, 2, 3 ]


console.log("\n--- 11c) Merge two objects and override one property using spread ---");

const defaultConfig = {
  theme: 'dark',
  fontSize: 16,
  timeout: 5000
};

const userConfig = {
  fontSize: 24, // This will override the default
  timeout: 1000 // This will override the default
};

// Merge: userConfig properties come second, overriding defaultConfig values
const finalConfig = { ...defaultConfig, ...userConfig };

console.log('Default:', defaultConfig);
console.log('User:', userConfig);
console.log('Final Config:', finalConfig);

