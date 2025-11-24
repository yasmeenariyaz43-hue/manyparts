/**
 * JavaScript Scoping (let/var/const) Examples and Explanations
 */

console.log("--- 5a) Scoping with 'var' (Function/Global Scope) ---");

// 'var' does not respect block scope (like for loops)
for (var i = 0; i < 3; i++) {
  // i is accessible inside here
}
console.log(`Value of i outside the loop (using var): ${i}`);
// Expected Output: 3 (The variable leaks out of the loop block)


console.log("\n--- 5b) Scoping with 'let' (Block Scope) ---");

// 'let' respects block scope ({})
for (let j = 0; j < 3; j++) {
  // j is only accessible inside here
}

try {
  console.log(`Value of j outside the loop (using let): ${j}`);
} catch (error) {
  // This line catches the expected error
  console.error('Error caught:', error.message);
}
// Expected Output: Error caught: j is not defined (A ReferenceError is thrown)


console.log("\n--- 5c) Why use 'const'? (Preventing Reassignment) ---");

// 'const' prevents the variable identifier from being reassigned.

const PI = 3.14159;

try {
    // Attempting to reassign a const throws an error
    PI = 3.14;
} catch (error) {
    console.error('Error caught:', error.message);
}
console.log(`The constant PI remains: ${PI}`);
// Expected Output: Error caught: Assignment to constant variable.
// Expected Output: The constant PI remains: 3.14159


// Note: 'const' for objects/arrays only prevents reassignment of the variable name, not modification of its contents.
const user = { name: "Alice" };
user.name = "Bob"; // This is allowed
console.log(`User name can be modified even with const: ${user.name}`);
// Expected Output: User name can be modified even with const: Bob
