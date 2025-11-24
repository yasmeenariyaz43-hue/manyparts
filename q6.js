/**
 * JavaScript Ternary Operator Examples
 */

console.log("--- 6a) Convert if/else statement into a ternary ---");

let kmph = 80; // Example value

// Original if/else (for context)
/*
let speed;
if (kmph > 60) {
  speed = "Fast";
} else {
  speed = "Normal";
}
*/

// Ternary conversion: condition ? valueIfTrue : valueIfFalse
const speed = kmph > 60 ? "Fast" : "Normal";

console.log(`Speed at ${kmph} kmph is: ${speed}`);

kmph = 40; // Test the else branch
const speed2 = kmph > 60 ? "Fast" : "Normal";
console.log(`Speed at ${kmph} kmph is: ${speed2}`);

// Expected Output:
// Speed at 80 kmph is: Fast
// Speed at 40 kmph is: Normal


console.log("\n--- 6b) Simple ternary for Adult/Minor check ---");

const age1 = 22;
const age2 = 15;

// The entire ternary expression can be placed directly inside console.log
console.log(`Age ${age1} status: ${age1 >= 18 ? "Adult" : "Minor"}`);
console.log(`Age ${age2} status: ${age2 >= 18 ? "Adult" : "Minor"}`);

// Expected Output:
// Age 22 status: Adult
// Age 15 status: Minor


console.log("\n--- 6c) Nested ternary for Positive/Zero/Negative check ---");

const number1 = 5;
const number2 = 0;
const number3 = -5;

// Nested ternary logic flow:
// Is number > 0 ? "Positive"
// ELSE (is number === 0 ? "Zero"
//      ELSE "Negative")

const checkNumber = (num) =>
  num > 0 ? "Positive" : num === 0 ? "Zero" : "Negative";

console.log(`${number1} is: ${checkNumber(number1)}`);
console.log(`${number2} is: ${checkNumber(number2)}`);
console.log(`${number3} is: ${checkNumber(number3)}`);


