/**
 * JavaScript Optional Chaining More Practice Examples
 */

console.log("--- 12a) Access nested properties safely when they exist ---");

const userWithAddress = {
  name: "Alex",
  address: {
    city: "Bangalore"
  }
};

// Accessing safely using optional chaining (?. ensures 'address' exists first)
const city = userWithAddress.address?.city;

console.log(`User's city is: ${city}`);
// Expected Output: User's city is: Bangalore


console.log("\n--- 12b) Access a non-existent nested property (returns undefined safely) ---");

const userWithoutJob = {
  name: "Alex",
  address: { /* ... */ }
  // 'job' property is intentionally missing
};

// Accessing 'job.title' safely:
// The expression stops at 'userWithoutJob.job' (which is undefined) and returns 'undefined' for the whole expression.
const jobTitle = userWithoutJob.job?.title;

console.log(`User's job title is: ${jobTitle}`);
// Expected Output: User's job title is: undefined
// (Crucially, no runtime error was thrown)


console.log("\n--- 12c) Example where optional chaining prevents a runtime error ---");

const responseData = {
  id: 1,
  // 'data' property is missing, maybe due to an API error
};

console.log("Attempting access without optional chaining (causes error):");
// --- Without optional chaining (Will crash the program) ---
try {
  // Trying to access responseData.data.items causes a TypeError because 'data' is undefined
  // const firstItem = responseData.data.items;
  console.log("This line won't run because of the error above.");
} catch (error) {
  console.log("Error caught (without ?.):", error.message);
}

console.log("\nAttempting access WITH optional chaining (prevents crash):");
// --- With optional chaining (Safe) ---
// Checks if 'data' exists, then if 'items' exists, then accesses the first element safely.
const firstItemSafely = responseData.data?.items?.

console.log(`Safely accessed first item: ${firstItemSafely}`);
