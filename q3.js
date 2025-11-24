/**
 * JavaScript Rest, Spread & Object Copying Examples
 */

console.log("--- 3a) Use spread to make a shallow copy of an object ---");

const product = { name: "Pen", price: 10 };

// Create a new object literal and spread the properties of 'product' into it.
const productCopy = { ...product };

console.log('Original:', product);
console.log('Copy:', productCopy);

// Verify they are different objects by modifying the copy
productCopy.price = 15;
console.log('Original after copy modified:', product); // price is still 10
console.log('Copy after copy modified:', productCopy);   // price is 15


console.log("\n--- 3b) Merge two objects using spread ---");

const a = { x: 1 };
const b = { y: 2, x: 99 };

// Create a new object and spread both objects into it
const mergedObject = { ...a, ...b };

console.log('Object A:', a);
console.log('Object B:', b);
console.log('Merged Object:', mergedObject);
// Expected Output: Merged Object: { x: 99, y: 2 } (Value from B overwrites A)


console.log("\n--- 3c) Use rest operator in a function for max value ---");

// The rest operator (...nums) collects all arguments passed into a single array named 'nums'.
function maxValue(...nums) {
  // We use the spread operator here to pass the array elements as individual arguments to Math.max()
  return Math.max(...nums);
}

// Test cases
console.log(`Max value of (1, 5, 2, 8, 3): ${maxValue(1, 5, 2, 8, 3)}`);
console.log(`Max value of (100, 20): ${maxValue(100, 20)}`);

// Expected Output:
// Max value of (1, 5, 2, 8, 3): 8
// Max value of (100, 20): 100
