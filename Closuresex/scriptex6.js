var Module = (function () {
    function privateMethod() {
        console.log("private");
    }

    return {
        publicMethod: function () {
            console.log("public");
        },
    };
})();
Module.publicMethod();
Module.privateMethod();


/*Understanding the Code
var Module = (function () {
    function privateMethod() {
        console.log("private");
    }

    return {
        publicMethod: function () {
            console.log("public");
        },
    };
})();
Module.publicMethod();   // ✔ prints "public"
Module.privateMethod();  // ❌ ERROR

🔍 What is happening?
✔ 1. This is an IIFE (Immediately Invoked Function Expression)
(function () { ... })();


It runs immediately.

It returns an object containing only publicMethod.

So after execution:

Module = {
   publicMethod: function () { console.log("public") }
}

✔ 2. Why is privateMethod not available?

Because privateMethod is inside the IIFE scope, not inside the returned object.

So it is private.

privateMethod → private, accessible only inside IIFE
publicMethod  → public, because it is returned


This is the Module Pattern → used to create private and public functions.

❌ 3. Why this produces an ERROR?
Module.privateMethod();


Because Module does NOT contain privateMethod.

Try printing:

console.log(Module);


Output:

{ publicMethod: f }


No privateMethod inside → so calling it gives:

TypeError: Module.privateMethod is not a function

🔐 Why is this pattern useful?

It helps create private variables/functions in JavaScript.

Example:

You want some helper logic hidden

Only expose safe public APIs

✔ Summary
Function	Scope	Accessible from outside?
privateMethod	Inside IIFE (private)	❌ No
publicMethod	Returned object	✔ Yes
*/