function outer()
{  
    let a=10;
    function inner()
    {
        console.log(a);
    }
     inner();
}
outer();

/*Why does this work?

Because inner() is written inside outer().

So the scope chain is:

inner → outer → global


JS knows this before execution even starts.

Output:

10

Key rule to remember (golden rule 🏆)

👉 A function can access variables of its parent scope
👉 A parent cannot access variables of its child

Example: parent CANNOT access child variable
function outer() {
    function inner() {
        let x = 5;
    }
    console.log(x); // ❌ ReferenceError
}

outer();


Because x is lexically scoped to inner.

Lexical scope ≠ Call location

This confuses many people, so look at this carefully 👇

function outer() {
    let a = 10;

    function inner() {
        console.log(a);
    }

    return inner;
}

const fn = outer();
fn();   // still prints 10


Even though:

outer() is finished

inner() is called from global scope

📌 JS doesn’t care where inner() is called
📌 It cares where inner() was written

That’s lexical scope.

How this connects to closures

Because of lexical scope:

JS knows inner() depends on a

So it preserves a in memory

That preserved scope = closure

👉 Closure exists BECAUSE of lexical scope

Visual mental model 🧠
Global Scope
 └── outer()
      └── inner()  ← can see a


Access always flows outward, never inward.

Quick comparison (important)
Concept	Meaning
Lexical Scope	Where variables are defined in code
Scope Chain	How JS searches for variables
Closure	Function + remembered lexical scope
One-line exam / interview answer

Lexical scope means that a function’s scope is determined by its position in the source code, and it can access variables from its outer scopes.

If you want, next I can explain:

Lexical scope vs this

Lexical scope with let, const, var

Why setTimeout works with closures

Lexical environment vs scope chain (interview favorite)
*/