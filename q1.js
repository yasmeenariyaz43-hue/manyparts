/**
 * JavaScript Template Literals and Expressions Examples
 */

console.log("--- 1a) Calculate result inside a template literal ---");

// The expression 5 + 7 is evaluated to 12 before the string is printed.
const result = `5 + 7 = ${5 + 7}`;

console.log(result);
// Expected Output: 5 + 7 = 12


console.log("\n--- 1b) Create a multi-line string ---");

// Template literals inherently respect line breaks and white space within the string.
const multiLineString = `
This is the first line.
This is the second line.
This is the third line.
`;

console.log(multiLineString);
// Expected Output (with leading/trailing newlines):
// This is the first line.
// This is the second line.
// This is the third line.


console.log("\n--- 1c) Use variables in a template literal ---");

const firstName = "John";
const lastName = "Doe";

// The variables are interpolated into the final string using ${variableName} syntax.
const fullName = `Full Name: ${firstName} ${lastName}`;

console.log(fullName);
// Expected Output: Full Name: John Doe
