/*
Types of Errors in JavaScript
Syntax Errors: 
This happens when the code doesn't follow the correct syntax (e.g., missing parentheses, brackets, or commas).
*/

console.log("Hello Rohit" 
// Missing closing parenthesis

// Reference Errors:
//  Occurs when we try to access a variable that hasn’t been declared.Reference Errors:
//  Occurs when we try to access a variable that hasn’t been declared.

console.log(x); // ReferenceError: x is not defined

// Type Errors: 
// This happens when a value is not of the expected type (e.g., trying to call a method on undefined).

let num = 5;
num.toUpperCase(); // TypeError: num.toUpperCase is not a function

// Range Errors: 
// Occurs when a value is out of range, like passing an invalid number to a function.
let arr = Array(-1); // RangeError: Invalid array length

// Custom Errors: 
// A custom error is an error that you create yourself to give more specific messages that make sense for your app. 
// It helps you explain exactly what went wrong in a way that's easy to understand and fix.

throw new Error("Custom error occurred");

