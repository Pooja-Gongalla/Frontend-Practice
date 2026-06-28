/*1. Arrow Functions Do NOT Have Their Own this

Arrow functions use lexical this, meaning they take this from the surrounding scope.

Sometimes this is not what we want, especially in objects or classes.

Problem Example
const user = {
  name: "Pooja",
  greet: () => {
    console.log(this.name);
  }
};

user.greet();

Output

undefined

Why?

Because this refers to the global scope, not the user object.

Correct Way (Normal Function)
const user = {
  name: "Pooja",
  greet: function () {
    console.log(this.name);
  }
};

user.greet();

Output

Pooja

📌 Real-world rule

Use normal functions for object methods.

2. Cannot Be Used as Constructors

Arrow functions cannot be used with new.

Example
const Person = (name) => {
  this.name = name;
};

const p1 = new Person("John");

Output

TypeError: Person is not a constructor
Correct Way
function Person(name) {
  this.name = name;
}

const p1 = new Person("John");
console.log(p1.name);

📌 Real-world usage:

Constructors like:

User

Product

Order

must use normal functions or classes.

3. No arguments Object

Normal functions have an arguments object.
Arrow functions do not have it.

Example
const test = () => {
  console.log(arguments);
};

test(1,2,3);

Output

ReferenceError
Correct Way
function test() {
  console.log(arguments);
}

test(1,2,3);

Or use rest parameters.

const test = (...args) => {
  console.log(args);
};

test(1,2,3);
4. Not Good for Object Methods

Arrow functions inside objects can cause unexpected this behavior.

Example
const counter = {
  count: 0,
  increment: () => {
    this.count++;
  }
};

counter.increment();
console.log(counter.count);

Output

0

Because this is not the object.

Correct Way
const counter = {
  count: 0,
  increment() {
    this.count++;
  }
};

counter.increment();
console.log(counter.count);

Output

1
5. Harder to Debug in Some Cases

Arrow functions are anonymous, which can make debugging stack traces harder.

Example:

setTimeout(() => {
  throw new Error("Something went wrong");
}, 1000);

Debugging may not clearly show the function name.

Named functions are easier to trace.

6. Cannot Be Used as Generator Functions

Arrow functions cannot use yield.

Example

❌ Not allowed

const generator = () => {
  yield 1;
};

Only normal functions can be generators.

function* generator() {
  yield 1;
}
Summary (Important for Interviews)
Disadvantage	Explanation
No own this	Uses parent scope this
Cannot be constructors	Cannot use new
No arguments object	Must use rest parameters
Bad for object methods	this may break
Harder debugging	Often anonymous
No generator functions	Cannot use yield

✅ Simple interview answer

Arrow functions are shorter and useful for callbacks and array methods, but they should not be used for object methods, constructors, or situations where we need this, arguments, or generators.

If you want, I can also show 5 interview trap questions about arrow functions that confuse even experienced developers. These are very commonly asked in React/JavaScript interviews.

Do you like this personality?


*/

/*
/*function test()
{
    console.log(arguments);
}
test(1,2,3,4);
*/
/*
function test(...args)
{
    console.log(args);
}
test(1,2,3);

*/