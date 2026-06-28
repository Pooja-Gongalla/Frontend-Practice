/*  Stateful Functions (Remembering Previous Values) */

function Creategenerator()
{
    let id=0;
   return function()
   {
        id++;
        return id;      
   };

}
const generator=Creategenerator();
console.log(generator());
console.log(generator());


/*Each call remembers where it left off

Useful for counters, sequences, caching
*/

/*Step-by-Step (Simple Mental Model)
Example:
function createCounter() {
    let count = 0;

    return function () {
        count++;
        return count;
    };
}

const counter = createCounter();

1️⃣ What normally happens (without closure)

Normally, when a function finishes:

Its local variables are destroyed

Memory is freed

function test() {
    let x = 10;
}
test(); // x is gone after this

2️⃣ What is different here?
function createCounter() {
    let count = 0;

    return function () {
        count++;
        return count;
    };
}

Important thing:

The inner function uses count.

So JavaScript says:

“I cannot destroy count because another function still needs it.”

3️⃣ JavaScript keeps count alive (this is the closure)

After createCounter() finishes:

count is not deleted

It is stored in a hidden memory box

That memory box is attached to the returned function

Think of it like this:

counter → function() {
   count++;
   return count;
}

Closure memory:
count = 0

4️⃣ When you call counter()
counter();


JavaScript:

Looks inside the function

Doesn't find count locally

Looks into the closure memory

Finds count

Updates it

5️⃣ Next call uses the SAME memory
counter(); // again


The same closure memory is used:

count was 1 → becomes 2


So the function remembers.

🔁 Visual Timeline
First call:
count = 0 → 1

Second call:
count = 1 → 2

Third call:
count = 2 → 3


The value is never reset.

🧩 Why doesn’t it reset?

Because:

createCounter() runs only once

count is created once

Inner function references it

JavaScript keeps it alive

🧠 Real-World Analogy

Think of a backpack 🎒:

createCounter() puts count into a backpack

The returned function carries that backpack everywhere

Each time you open the backpack, the value is still there

🎤 Interview One-Liner

A function remembers values because JavaScript preserves the outer scope variables in memory as long as an inner function still references them. This preserved scope is called a closure.
*/-