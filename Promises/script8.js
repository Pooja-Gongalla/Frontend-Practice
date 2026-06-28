
//🔥 2. Reject Case

const p = new Promise((_, reject) => {
    reject("Error");
});
p.catch((result) => {
    console.log("result");
})


//3 Promise chaining 

Promise.resolve(1)
    .then(x => x + 1)
    .then(x => x * 2)
    .then(console.log);

//4. Returning Promise inside then






//11. Multiple then on same promise
const p1 = Promise.resolve("Hi");
p1.then(console.log);
p1.then(console.log);


Promise.resolve(1)
    .then(x => Promise.resolve(x + 2))
    .then(console.log);
/*

✅ Key Idea: .then() automatically passes the result

Every .then() receives the resolved value from the previous step.
*/




Promise.resolve("Done")
    .finally(() => console.log("Finally"))
    .then(console.log);

/*Step 1: Promise.resolve("Done")
Creates a resolved Promise
Value = "Done"
✅ Step 2: .finally(() => console.log("Finally"))
.finally() runs after the promise settles (either resolved or rejected)
It does NOT receive the value
It does NOT change the value

👉 So it simply executes:

console.log("Finally");

⚠️ Important:

.finally() passes the original value forward unchanged
✅ Step 3: .then(console.log)

Now the original resolved value "Done" is passed to .then()

This is equivalent to:

.then(value => console.log(value))

So it prints:

Done
📌 Final Output
Finally
Done
*/

// 🔥 5. Error Propagation

Promise.resolve()
    .then(() => {
        throw "Error";
    })
    .then(() =>

        console.log("the throw error"))
    .catch(console.log);