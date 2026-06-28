/*Data Privacy (Encapsulation) 
Benefit:

Prevents direct modification

Encapsulated data, like private properties in OOP

*/

function createCounter() {
  let count = 0; // private

  return {
    increment() {
      count++;
      console.log(count);
    },
    getCount() {
      return count;
    }
  };
}

const counter = createCounter();

counter.increment(); // 1
counter.increment(); // 2

console.log(counter.count); // ❌ undefined (private!)



/*✅ 1. Why we use return { ... }?

Inside createCounter(), we create some functions:

increment() { ... }
getCount() { ... }


But these functions must be sent back (returned) so that the outside world can use them.

Think of it like this:

createCounter() is a factory.

It returns an object that has some methods inside it.

Those methods still remember the private variable count because of closure.

So:

return {
  increment,
  getCount
};


means:

“Give these methods to whoever calls createCounter() so they can use them.”

✅ 2. Why we are not calling getCount() here?

Because this line:

console.log(counter.count);


is NOT calling getCount().

You simply wrote:

counter.count


But the object you returned has no property named count, so the result is undefined.

To get the actual count, you must call:

counter.getCount();


Because this function has access to the private variable count inside the closure.

✅ 3. Why don’t we store count directly on the object?

Because we want data privacy.

If you wrote:

return {
  count: count
}


then anyone could do:

counter.count = 9999; // ❌ can overwrite easily


But because count is inside the closure, not inside the object:

No one can modify it directly.

Only your functions can change it.

This is encapsulation, similar to private variables in Java or C++.

📌 Visualization (VERY IMPORTANT)
function createCounter() {
  let count = 0;

  return {        // returning an object with functions
    increment() {  
      count++;    // this function remembers "count"
      console.log(count);
    },
    getCount() {
      return count;  // this function also remembers "count"
    }
  };
}


When you run:

const counter = createCounter();


You get:

counter: {
  increment: function,
  getCount: function
}


But count is NOT part of the object.

It lives in a hidden closure memory:

createCounter()
   └── count = 0 (private)
   └── increment() (can access count)
   └── getCount() (can access count)


This is why counter.count → ❌ undefined


Summary in One Line

We use return { ... } to expose only selected functions,
and closures make count private so it cannot be accessed or changed from outside.
*/




/*✅ When we say "the object has no property named count" — what does that mean?

Look at your code:

return {
  increment() { ... },
  getCount() { ... }
};


This is the object being returned.

That object contains ONLY TWO properties:

{
  increment: function,
  getCount: function
}


There is no key/property named count inside this object.

So when you do:

counter.count


JavaScript checks inside the object:

Does this object contain a property called "count"?  
 → NO


So JavaScript returns:

undefined


That’s what "the object has no property named count" means.

📌 Check Yourself — Look at the Returned Object

If you log it:

console.log(counter);


You will see:

{
  increment: f,
  getCount: f
}


You will NOT see this:

{
  count: 0
}


because you never returned count.

✨ Why isn't count inside the returned object?

Because count lives inside the function, not in the object:

function createCounter() {
  let count = 0;  // private variable inside function


Only these functions can access it:

increment() { count++; }
getCount() { return count; }


This is called a closure.

✔ Correct Way to access count

Since count is private and NOT part of the object, you must use the provided method:

console.log(counter.getCount());
*/