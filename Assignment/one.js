/* 

Higher-Order Functions and Arrow Functions
All the following tasks must be strictly be writtern in arrow functions only.



Task 1: Using Array Methods

Write a function squareNumbers(arr) using map() and arrow functions



Task 2: Custom Filter Function

Create a function filterEvenNumbers(arr) using filter() and arrow functions


*/

const SquareNumbers = (arr) => {
    // Validate the array is an actual array
    if (!Array.isArray(arr)){
        throw new TypeError("Input must be an array.")
    }
    // Validate that all elements of an array is Numbers.
    
    arr.forEach((num,index) => {
        if (typeof num !== "number" || isNaN(number)){
            throw new TypeError(`Element at ${index} is not a valid number.`);
        }
    });
    
    return arr.map(num => num ** 2);
    
};

const filter_EvenNumbers = (arr) => {
    // Validate the array is an actual array
    if (!Array.isArray(arr)){
        throw new TypeError("Input must be an array.")
    }
    // Validate that all elements of an array is Numbers.
    
    arr.forEach((num,index) => {
        if (typeof num !== "number" || isNaN(number)){
            throw new TypeError(`Element at ${index} is not a valid number.`);
        }
    });
    return arr.filter(num => num%2 === 0);
};

/// Helper: validates that input is an array of valid numbers
const validateNumberArray = (arr) => {
  if (!Array.isArray(arr)) {
    throw new TypeError("Input must be an array.");
  }

  arr.forEach((num, index) => {
    if (typeof num !== "number" || isNaN(num)) {
      throw new TypeError(`Element at index ${index} is not a valid number.`);
    }
  });
};

// 1. Square every number
const squareNumbers = (arr) => {
  validateNumberArray(arr);
  return arr.map((num) => num ** 2);
};

// 2. Keep only even numbers
const filterEvenNumbers = (arr) => {
  validateNumberArray(arr);
  return arr.filter((num) => num % 2 === 0);
};

// 3. Sum only the positive numbers
const sumPositiveNumbers = (arr) => {
  validateNumberArray(arr);
  return arr
    .filter((num) => num > 0)
    .reduce((acc, num) => acc + num, 0);
};

// 4. Get names from an array of objects
const getNames = (arr) => arr.map((person) => person.name);

// 5. Find the longest word
const findLongestWord = (arr) =>
  arr.reduce((acc, word) => (word.length > acc.length ? word : acc), "");



/*
Nested Functions and Context
Task 1: Using this in Objects

Create an object person with a method introduce() that uses this

additionally add properties of name & age that will result in Hi, my name is Hitesh and I am 19.5 years old on calling introduce()



Task 2: Function within a function

Write a function outer() that contains another function inner() and returns a value of 'Inner function called' on calling outer()


*/

const outer = ()=> {
    const inner = () => {
        return "Inner Function called!.";
    };
    return inner();
};

const dog = {
    name: "Rohit",
    bark: function(){
    return this.name + "Says woof..!"
}};