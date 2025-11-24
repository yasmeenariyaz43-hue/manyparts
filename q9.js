/**
 * JavaScript Template Literals More Practice Examples
 */

console.log("--- 9a) Embedding a function call result into a template literal ---");

// Get the current date and format it as a readable string using an ES function call
const todayString = new Date().toDateString();

// Embed the result into a template literal using ${expression}
const outputDate = `Today's date is: ${todayString}`;

console.log(outputDate);

// Example Output:
// Today's date is: Mon Nov 24 2025 (Date will vary based on when executed)


console.log("\n--- 9b) Embedding multiple variables for dynamic strings ---");

const userName = "Alice";
const userScore = 92;

// Embed the variables directly into the string using expressions
const greetingMessage = `Hello ${userName}, your score is ${userScore}/100`;

console.log(greetingMessage);
