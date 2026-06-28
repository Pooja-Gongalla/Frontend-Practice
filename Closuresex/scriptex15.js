/*1  1. Memory Consumption

Closures keep references to outer variables, so those variables cannot be garbage collected. This may lead to higher memory usage.

Real-time Example: Large Data Stored in Closure

Problem

Even if createUser() finishes executing:

userData still stays in memory

Because the closure getUser() still references it

Real-world scenario

In React applications, if closures capture large objects or API responses, it can increase memory usage and slow down the app.
*/
function createUser()
{
  let userData=new Array(100000).fill("user");
    return function getUser()
    {
         console.log(userData.length);

    };
}
const user= createUser();
user();
//2) 
/*
Closures can make debugging harder because variables are stored in hidden scopes.

Example
function counter() {
  let count = 0;

  return function () {
    count++;
    console.log(count);
  };
}

const c1 = counter();
const c2 = counter();

c1();
c1();
c2();

Now we have:

c1 -> count = 2
c2 -> count = 1

Debugging becomes confusing because:

Each closure maintains its own private state

Variables are not directly accessible
*/


/*


5. Variables Cannot Be Garbage Collected

Closures may prevent variables from being cleaned up by garbage collection.

Example:

function createCache() {
  let cache = {};

  return function(key, value) {
    cache[key] = value;
  };
}

const store = createCache();

If the closure remains active:

cache stays in memory

Even if many items are addeded

This can lead to memory leaks.


.

1. First Understand Garbage Collection

In JavaScript, memory is automatically cleaned using Garbage Collection (GC).

Garbage Collector removes variables when they are no longer reachable.

Example:

function test() {
  let a = 10;
}

test();

After test() finishes:

variable a is not used anymore

JavaScript removes it from memory

✅ Memory is freed.

2. What Happens When Closures Exist

Now look at your example:

function createCache() {
  let cache = {};

  return function(key, value) {
    cache[key] = value;
  };
}

const store = createCache();
Execution Flow

Step 1: Function runs

createCache()

Inside it:

cache = {}

Step 2: It returns a function

function(key,value){
   cache[key] = value
}

Step 3: That returned function is stored in store

store → inner function
3. Important Concept: Closure Keeps Parent Variables Alive

The inner function remembers variables from its parent scope.

So even after createCache() finishes, the variable cache is not deleted.

Memory looks like this:

store (function)
   |
   └── closure
         |
         └── cache {}

So:

❌ Garbage collector cannot remove cache

Because the function still references it.

4. Now Imagine Many Items Added

If you do this:

store("user1", "Pooja");
store("user2", "Rahul");
store("user3", "John");

Then memory becomes:

cache = {
   user1 : "Pooja",
   user2 : "Rahul",
   user3 : "John"
}

If you keep adding:

for(let i=0;i<100000;i++){
   store("user"+i, i);
}

Now cache becomes very large.

cache = {
 user1:1
 user2:2
 user3:3
 ...
 user100000:100000
}

Since store function still exists:

❌ cache cannot be garbage collected

Memory keeps increasing.

5. Why This Can Cause Memory Leaks

A memory leak happens when:

Memory is used but never released.

In this case:

closure keeps reference to cache

garbage collector cannot delete it

memory grows continuously

Example scenario:

User data stored
Session data stored
API response stored

After hours:

Huge memory usage
Slow application
Possible crash
6. Real World Example (Very Common)

Example: Event listeners

function attachHandler() {
  let bigData = new Array(1000000).fill("data");

  document.getElementById("btn").onclick = function() {
     console.log(bigData.length);
  };
}

Problem:

bigData is huge

event listener closure keeps reference

memory never released

7. How To Avoid This
1️⃣ Clear unused data
cache = null;
2️⃣ Limit cache size

Example:

if(Object.keys(cache).length > 100){
   cache = {};
}
3️⃣ Use WeakMap (advanced)
let cache = new WeakMap();

Garbage collector can remove unused entries.

8. Important Interview Point

Closures are powerful but dangerous.

Advantages:

Data privacy

Memoization

State preservation

Disadvantages:

Memory leaks

Unreleased memory

Large objects stay in memory

9. Simple One-Line Summary

Closure keeps variables alive in memory even after the parent function finishes, which can prevent garbage collection and cause memory leaks if large data is stored.






*/







