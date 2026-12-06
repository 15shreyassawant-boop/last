// ============================================================
// JavaScript Practical - Variables, Arrays, Objects
// Run with:  node practical.js
// ============================================================


// ------------------------------------------------------------
// Q1. Declare variables using let, const and var (and scope)
// ------------------------------------------------------------
function variableScopeDemo() {
  var city = "Mumbai";        // function-scoped
  let age = 22;               // block-scoped
  const country = "India";    // block-scoped, cannot be reassigned

  if (true) {
    var carName = "Honda";    // var ignores the block -> visible in whole function
    let score = 90;           // let stays inside this { } block
    const pi = 3.14;          // const stays inside this { } block
    console.log("Inside block  ->", carName, score, pi);
  }

  console.log("Outside block ->", carName);   // works (var is function-scoped)

  try {
    console.log(score);                       // error (let is block-scoped)
  } catch (err) {
    console.log("let score  ->", err.message);
  }

  try {
    console.log(pi);                          // error (const is block-scoped)
  } catch (err) {
    console.log("const pi   ->", err.message);
  }

  age = 23;                                   // let can be reassigned
  try {
    country = "USA";                          // const cannot be reassigned
  } catch (err) {
    console.log("const country ->", err.message);
  }

  console.log(city, age, country);
}

/*
 Scope difference:
 - var   : function-scoped. Ignores { } blocks (if, for...). Can be redeclared
           and reassigned. It is hoisted and initialised as undefined.
 - let   : block-scoped. Can be reassigned, cannot be redeclared in the same
           scope. In the "temporal dead zone" before its declaration.
 - const : block-scoped. Cannot be reassigned or redeclared. Must be given a
           value when declared. (Objects/arrays declared with const can still
           have their contents changed.)
*/


// ------------------------------------------------------------
// Q2. fruits array + function returning the second fruit
// ------------------------------------------------------------
const fruits = ["Apple", "Banana", "Mango", "Orange", "Grapes"];

function getSecondFruit(arr) {
  return arr[1];              // index starts at 0, so 2nd item = index 1
}


// ------------------------------------------------------------
// Q3. push() then pop() on an array, return the modified array
// ------------------------------------------------------------
function pushAndPop(arr) {
  arr.push("Pineapple");      // adds to the END of the array
  arr.pop();                  // removes the LAST element (Pineapple)
  return arr;                 // same as the original array
}


// ------------------------------------------------------------
// Q4. map() - square every number
// ------------------------------------------------------------
const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

function squareNumbers(arr) {
  return arr.map((num) => num * num);
}


// ------------------------------------------------------------
// Q5. filter() - keep only odd numbers (remove the even ones)
// ------------------------------------------------------------
function getOddNumbers(arr) {
  return arr.filter((num) => num % 2 !== 0);
}


// ------------------------------------------------------------
// Q6. person object + greeting function
// ------------------------------------------------------------
const person = {
  name: "Rahul",
  age: 22,
  occupation: "Student",
};

function greet(p) {
  console.log(`Hello, my name is ${p.name}. I am ${p.age} years old and I work as a ${p.occupation}.`);
}


// ------------------------------------------------------------
// Q7. Area of a rectangle from { width, height }
// ------------------------------------------------------------
function rectangleArea(rect) {
  return rect.width * rect.height;
}


// ------------------------------------------------------------
// Q8. Object.keys() - return the keys of an object
// ------------------------------------------------------------
function getKeys(obj) {
  return Object.keys(obj);
}


// ------------------------------------------------------------
// Q9. Object.assign() - merge two objects into one
// ------------------------------------------------------------
function mergeObjects(obj1, obj2) {
  // {} as the first argument so the original objects are NOT changed
  return Object.assign({}, obj1, obj2);
}


// ------------------------------------------------------------
// Q10. reduce() - sum of all numbers
// ------------------------------------------------------------
function sumArray(arr) {
  return arr.reduce((total, num) => total + num, 0);   // 0 = starting value
}


// ============================================================
// OUTPUT - calling every function
// ============================================================
console.log("----- Q1: var / let / const -----");
variableScopeDemo();

console.log("\n----- Q2: Second fruit -----");
console.log("Fruits:", fruits);
console.log("Second fruit:", getSecondFruit(fruits));

console.log("\n----- Q3: push() and pop() -----");
console.log(pushAndPop(["Apple", "Banana", "Mango"]));

console.log("\n----- Q4: map() squares -----");
console.log("Numbers:", numbers);
console.log("Squared:", squareNumbers(numbers));

console.log("\n----- Q5: filter() odd numbers -----");
console.log(getOddNumbers(numbers));

console.log("\n----- Q6: Person greeting -----");
greet(person);

console.log("\n----- Q7: Rectangle area -----");
console.log("Area:", rectangleArea({ width: 8, height: 5 }));

console.log("\n----- Q8: Object.keys() -----");
console.log(getKeys(person));

console.log("\n----- Q9: Object.assign() merge -----");
console.log(mergeObjects({ a: 1, b: 2 }, { c: 3, d: 4 }));

console.log("\n----- Q10: reduce() sum -----");
console.log("Sum:", sumArray(numbers));