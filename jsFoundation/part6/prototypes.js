let computer = { cpu: 12 };
let lenovo = {
  screen: "HD",
  __proto__: computer,
};
let tomHardware = {};

// console.log(`lenovo `, lenovo.__proto__);

let genericCar = { tyres: 4 };

let tesla = {
  driver: "AI",
};

Object.setPrototypeOf(tesla, genericCar);

console.log(`tesla `, Object.getPrototypeOf(tesla));



/*
Prototypes in JavaScript
Task: Prototype Chaining

Create a constructor function Animal that has a method speak() that return 'Animal speaking'.

Then create another constructor Dog that inherits from Animal using prototypes.

The Dog constructor should add a method bark() that returns 'Woof!'. Demonstrate the prototype chain between Dog and Animal.

*/

function Animal() {}

Animal.prototype.speak = function () {
  return 'Animal speaking';
};

function Dog() {}

Dog.prototype = Object.create(Animal.prototype);
Dog.prototype.constructor = Dog;

Dog.prototype.bark = function () {
  return 'Woof!';
};

const d = new Dog();

console.log(d.bark());    // Woof!
console.log(d.speak());   // Animal speaking

console.log(Object.getPrototypeOf(d) === Dog.prototype);                // true
console.log(Object.getPrototypeOf(Dog.prototype) === Animal.prototype); // true
console.log(d instanceof Animal);                                       // true



/*
Task 1: Create a Functional Constructor

Create a functional constructor Person that takes name and age as parameters.
 Add a method greet() to the constructor that returns "Hello, my name is [name]".
*/

function Person(name,age){

  if (age !== "number" || isNaN(age) || age <= 0){
    throw new Error("Age must be a positive number.")
  }
  this.name = name 
  this.age = age
}

Person.prototype.greet = function(){
  return `Hello, my name is ${this.name}`
}

/**
 * 
Task 2: Handle Errors

Modify the Person constructor to throw an error 
if the age is not a positive number.
 */
function Person(name, age) {
  if (age <= 0) {
    throw new Error('Age must be a positive number');
  }
 
  this.name = name;
  this.age = age;
 
  this.greet = function() {
    return `Hello, my name is ${this.name}`;
  };
}


