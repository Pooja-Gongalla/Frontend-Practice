const p1=Promise.resolve("User");
const p2=Promise.resolve("Data");
const p3=Promise.reject("Notifi");
Promise.all([p1,p2,p3])
.then(results=>
{
    console.log("success");
    console.log("the promise",results);
})
.catch(err=>console.log(err));


/*Step-by-Step Execution
✅ Step 1: What are p1, p2, p3?
Promise.resolve("User")

👉 This means:

Promise is already resolved
Value = "User"

So:

p1 → fulfilled with "User"
p2 → fulfilled with "Data"
p3 → fulfilled with "Notifi"
✅ Step 2: What does Promise.all() do?
Promise.all([p1, p2, p3])

👉 It:

Runs all promises in parallel
Waits for all to succeed
Returns an array of results

👉 So expected result:

["User", "Data", "Notifi"]
✅ Step 3: .then(results => {...})

Here:

.then(results => {
    console.log("err");
})

👉 results actually contains:

["User", "Data", "Notifi"]

❗ But you are NOT using it

👉 Instead, you are printing:

console.log("err");

So output will be:

err
❌ What’s the Mistake?

👉 You're logging "err" even though:

No error happened
Promises succeeded
✅ Correct Version
Promise.all([p1, p2, p3])
  .then(results => {
    console.log(results);
  })
  .catch(err => console.log(err));

👉 Output:

["User", "Data", "Notifi"]
🔹 When does .catch() run?

👉 Only when ANY promise fails

Example:

const p2 = Promise.reject("Failed");
Promise.all([p1, p2, p3])
  .then(results => {
    console.log(results);
  })
  .catch(err => console.log(err));

👉 Output:

Failed

👉 Important:

If one fails → entire Promise.all fails
.then() will NOT run
🔥 Key Concepts (Very Important)
✅ 1. Promise.all
Success → returns array
Failure → stops immediately
✅ 2. .then()
Runs only on success
Receives result
✅ 3. .catch()
Runs only on failure
🔹 Real-Time Example

👉 Think like this:

p1 → user API
p2 → orders API
p3 → notifications API

👉 Promise.all:

Waits for ALL APIs
Then shows dashboard
🚀 Interview Tip

If interviewer shows your code:

👉 You should say:

“Here, all promises are resolved successfully, but instead of using the results, we are logging a static string ‘err’, which is misleading. We should log the actual results.”
*/



/*
Scenario 4: Even if one API fails, show remaining data

👉 Use Promise.allSettled()
*/

const r1=Promise.reject();
const r2=Promise.reject();

Promise.allSettled([r1,r2])
.then(results=>
{
    console.log("results");
})
.catch(err=>console.log(err));
/*1. Creating Promises
p1 → ✅ resolved with "User"
p2 → ❌ rejected with "Orders Failed"
p3 → ✅ resolved with "Notifications"
2. Promise.allSettled()

👉 This method waits for ALL promises to complete
👉 It does NOT fail if one promise fails

✔ It returns results for both success & failure
*/


/*5. First Response Wins
✅ Scenario 5: Fastest API Response (Race Condition)
*/


/*
In your code:

const r1 = Promise.reject();
const r2 = Promise.reject();

Promise.allSettled([r1, r2])
.then(results => {
    console.log("results");
})
.catch(err => console.log(err));

👉 The .catch() block will NEVER execute here.

✅ Why?

Because Promise.allSettled() never rejects.

It waits for all promises to settle (either fulfilled ✅ or rejected ❌)
Then it always resolves with an array of results
🔍 What happens in your case?

Both r1 and r2 are rejected, but allSettled still resolves:

[
  { status: "rejected", reason: undefined },
  { status: "rejected", reason: undefined }
]

So execution goes to:

.then(results => {
    console.log("results");
})
❌ When will .catch() run?

Only if something throws an error inside .then():

Promise.allSettled([r1, r2])
.then(results => {
    throw new Error("Something broke"); // 👈 now catch will run
})
.catch(err => console.log(err));
🧠 Key Difference (Important for interviews)
Method	Behavior
Promise.all()	❌ Rejects if ANY promise fails
Promise.allSettled()	✅ Always resolves (never rejects)
✅ Final Answer

👉 Your .catch() will not execute at all in this code because Promise.allSettled() never rejects.
*/




const r3=new Promise((res)=>setTimeout(()=>res("API 1"),3000));
const r4=new Promise((res)=>setTimeout(()=>res("API 2"),4000));
Promise.race([r3,r4])
.then(res=>console.log(res));

/*What is Promise.race()?

👉 It returns the result of the first promise that settles
(settle = either resolve OR reject)

3. What happens here?
Timer starts for both:
r3 → 3 sec ⏱️
r4 → 4 sec ⏱️

👉 r3 finishes first (after 3 seconds)

4. Output
API 1

✔ Because r3 won the race

⚡ Important Interview Point

👉 Promise.race():

Returns first completed promise
Ignores others after that
*/

/*Short answer

👉 You can absolutely use both resolve and reject with Promise.race()
👉 It’s NOT limited to timers (setTimeout)

🔍 What Promise.race() actually does

Promise.race() returns a promise that settles with the first promise that settles, whether:

✅ fulfilled (resolve)
❌ rejected (reject)
✅ Your example (with timers)
const r3 = new Promise((res) => setTimeout(() => res("API 1"), 3000));
const r4 = new Promise((res) => setTimeout(() => res("API 2"), 4000));

Promise.race([r3, r4])
.then(res => console.log(res));

✔ Output after 3 seconds:

API 1
💥 Example with reject
const r1 = new Promise((_, rej) => setTimeout(() => rej("Error API"), 2000));
const r2 = new Promise((res) => setTimeout(() => res("API Success"), 3000));

Promise.race([r1, r2])
.then(res => console.log(res))
.catch(err => console.log(err));

✔ Output after 2 seconds:

Error API

👉 Because reject happened first, .catch() runs

🚀 Without timers (important!)

You can use resolve/reject without setTimeout also:

const p1 = Promise.resolve("Immediate Success");
const p2 = new Promise((res) => setTimeout(() => res("Delayed"), 1000));

Promise.race([p1, p2])
.then(res => console.log(res));

✔ Output:

Immediate Success
🧠 Key takeaway
Concept	Explanation
Promise.race()	First settled promise wins
Uses resolve?	✅ Yes
Uses reject?	✅ Yes
Needs setTimeout?	❌ No
🎯 Final Answer

👉 You can use both resolve and reject with Promise.race()
👉 setTimeout is just for simulating delay — not required at all

If you want, I can give you 
a tricky interview question on race vs any vs all 🔥
*/


/*🔍 Your code:
const r1 = new Promise((_, rej) =>   setTimeout(() => rej("Error API"), 2000));

🤔 What is _ here?
In a Promise constructor:
new Promise((resolve, reject) => { ... })
There are two parameters:


resolve → for success


reject → for failure



👉 Why _ is used?
(_, rej)


_ is just a variable name


It means:
👉 "I am not going to use this parameter"


So:
(_, rej)
is same as:
(resolve, rej)
but you’re saying:

“I don’t need resolve, so I’ll ignore it”


🧠 Why developers use _?
It’s a convention (not a keyword)
Used when:


A parameter is required


But you don’t need it



🔁 Equivalent versions
All of these work the same:
(resolve, reject) => { ... }   // normal(_, reject) => { ... }         // ignore resolve(x, reject) => { ... }         // also works

⚡ Example to compare
Using both:
new Promise((resolve, reject) => {  resolve("Success");});
Ignoring resolve:
new Promise((_, reject) => {  reject("Error");});

🚀 In your case
const r1 = new Promise((_, rej) =>   setTimeout(() => rej("Error API"), 2000));


You only need reject


So _ is used to ignore resolve



🟢 Final takeaway


_ = unused parameter


Just a naming convention


Improves code readability



If you want, I can explain why Promise constructor always takes 2 params even if you use only one (this is often asked in interviews).
*/



Promise.any([
   Promise.reject("error"),
   Promise.resolve("anyone"),
   Promise.resolve("success")
 ])
.then(console.log);