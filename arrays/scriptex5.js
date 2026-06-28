const arrayLike={
    0:'a',
    1:'b',
    length:2,
};
console.log(Array.prototype.join.call(arrayLike, "+")); // 'a+b'

/*
function f() {
  console.log(Array.prototype.join.call(arguments, "+"));
}

f("a", "b"); // 'a+b'
*/

/*One-line interview explanation











Array.prototype.join is a generic method that operates on any object with numeric keys and a length property, and call() allows us to set this to an array-like objec
*/


/*Array — what is it?

Array is a constructor function in JavaScript.

const arr = [1, 2, 3];


Internally, this is equivalent to:

const arr = new Array(1, 2, 3);


So:

Array → blueprint

arr → object created from that blueprint

2️⃣ Array.prototype — why does this exist?

Every function in JS has a prototype object.

Array.prototype


This object contains all array methods, like:

join

map

filter

push

Example:

Array.prototype.join


Means:

“The shared join method for all arrays.”

Why prototype matters

All arrays do not store their own copy of join().

Instead:

arr → Array.prototype → Object.prototype


This saves memory and enables method sharing.

3️⃣ call() — what does it do?

call() is a method available on every function.

someFunction.call(thisValue, arg1, arg2)


Meaning:

“Run this function with this = thisValue.”

*/