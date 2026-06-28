/*1. Shorter and Cleaner Syntax

Arrow functions reduce boilerplate code and make functions easier to read.

Normal Function
function add(a, b) {
  return a + b;
}

console.log(add(5, 3));
Arrow Function
const add = (a, b) => a + b;

console.log(add(5, 3));
Benefit

Less code

More readable

Common in modern JavaScript

Real-time Example (Array Processing)
const prices = [100, 200, 300];

const updatedPrices = prices.map(price => price + 50);

console.log(updatedPrices);

Output

[150, 250, 350]

Used heavily in React, filtering products, transforming API data etc.

2. No this Confusion (Lexical this)

Arrow functions do not create their own this.
They inherit this from the surrounding scope.

This is extremely useful in event handlers and callbacks.

Problem with Normal Function
function Counter() {
  this.count = 0;

  setInterval(function () {
    this.count++;
    console.log(this.count);
  }, 1000);
}

new Counter();

Problem:

this.count → undefined

Because this changes.

Arrow Function Fix
function Counter() {
  this.count = 0;

  setInterval(() => {
    this.count++;
    console.log(this.count);
  }, 1000);
}

new Counter();

Now this refers to the Counter object.

Real-world usage

React event handlers

API callbacks

setTimeout / setInterval

3. Perfect for Array Methods

Arrow functions are widely used with:

map()

filter()

reduce()

find()

Real-time Example (E-commerce)
const products = [
  { name: "Laptop", price: 50000 },
  { name: "Mobile", price: 20000 },
  { name: "Tablet", price: 15000 }
];

const expensiveProducts = products.filter(product => product.price > 18000);

console.log(expensiveProducts);

Output

Laptop
Mobile

Used in:

product filtering

search functionality

dashboard analytics

4. Useful in React Components

In React we often use arrow functions for event handlers.

Example
function App() {

  const handleClick = () => {
    alert("Button clicked");
  };

  return (
    <button onClick={handleClick}>
      Click Me
    </button>
  );
}

Why arrow functions?

Cleaner

No this binding needed

Works well with hooks

5. Great for One-Line Functions
Example
const square = num => num * num;

console.log(square(5));

Output

25

Short and readable.

6. Common in API Data Transformation

Real-time example (Frontend developer work).

fetch("https://api.example.com/users")
  .then(response => response.json())
  .then(data => {
    const names = data.map(user => user.name);
    console.log(names);
  });

Arrow functions make async code much cleaner.

Summary (Why Arrow Functions in Real Projects)
Benefit	Why It Helps
Short syntax	Less code
Lexical this	No this bugs
Works great with array methods	Easy data transformation
Perfect for React	Clean event handlers
Good for callbacks	Cleaner async code
*/