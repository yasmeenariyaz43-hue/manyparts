/**
 * JavaScript Object Destructuring and Shorthand Properties/Methods Examples
 */

console.log("--- 8a) Object Destructuring ---");

const user = { id: 101, status: "active" };

// Destructuring to create local variables 'id' and 'status'
const { id, status } = user;

console.log(`User ID: ${id}`);
console.log(`User Status: ${status}`);
// Expected Output:
// User ID: 101
// User Status: active


console.log("\n--- 8b) Property Value Shorthand ---");

const productId = 456;
const role = "admin";

// Original verbose syntax (for context):
/*
const userObjectVerbose = {
  id: productId,
  role: role
};
*/

// Shorthand syntax (if variable name matches key name):
const userObjectShorthand = {
  productId,     // equivalent to productId: productId
  role           // equivalent to role: role
};

console.log(userObjectShorthand);
// Expected Output: { productId: 456, role: 'admin' }


console.log("\n--- 8c) Object Shorthand with Method Shorthand ---");

const name = "Gizmo";
const type = "Robot";

// Creating an object using property shorthand AND method shorthand
const robot = {
  name,       // Property shorthand
  type,       // Property shorthand

  // Method shorthand (ES6+): removes the 'function' keyword
  describe() {
    console.log(`I am ${this.name}, a type of ${this.type}.`);
  }
};

console.log(robot);
robot.describe();

