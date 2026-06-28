/* Closures scope chain*/
function sum(a) {
    return function (b) {
        return function (c) {
            return function (d) {
                return a + b + c + d;
            }
        }

    }

}
console.log(sum(1)(2)(3)(4));


/*our function:

function sum(a) {
    return function (b) {
        return function (c) {
            return function (d) {
                return a + b + c + d;
            }
        }
    }
}

console.log(sum(1)(2)(3)(4));
🔎 Step-by-Step Execution
✅ Step 1: sum(1)

Call:

sum(1)
What happens internally?

A new execution context is created for sum

a = 1

It returns this function:

function (b) {
    return function (c) {
        return function (d) {
            return a + b + c + d;
        }
    }
}

Important:
👉 That returned function remembers a = 1
This is called a closure.

Now we have:

sum(1) → function(b) { ... }
✅ Step 2: (2)

Now we immediately call the returned function:

sum(1)(2)

Now:

b = 2

a is still remembered (1)

It returns:

function (c) {
    return function (d) {
        return a + b + c + d;
    }
}

Now memory looks like:

a = 1
b = 2

Still no addition happened yet ❗

✅ Step 3: (3)
sum(1)(2)(3)

Now:

c = 3

a = 1

b = 2

Returns:

function (d) {
    return a + b + c + d;
}

Memory now:

a = 1
b = 2
c = 3

Still no calculation ❗

✅ Step 4: (4)
sum(1)(2)(3)(4)

Now:

d = 4

Finally this line executes:

return a + b + c + d;

So:

1 + 2 + 3 + 4 = 10

Now it returns:

10
🧠 Very Important Understanding

Until the last function runs:

JS is only returning functions

Each function keeps access to its outer variables

That is closure

The actual addition happens only at the final call

🎯 Memory Visualization

Think of it like nested boxes:

Box 1 → a = 1
    Box 2 → b = 2
        Box 3 → c = 3
            Box 4 → d = 4
                → Add everything

Each inner box can see outer box variables.

🔥 Super Important Interview Line

You can say:

Each function creates a new execution context and forms a closure over the previous parameters. The final function has access to all earlier parameters through lexical scope and performs the calculation.
*/