function createOrder() {
    return new Promise((resolve) => {
        setTimeout(() => resolve("resolve the promise"), 1000);
    });
}

function MakePayment() {
    return new Promise((resolve) => {
        setTimeout(() => resolve("Make payment"), 1000);
    });
}
/*
✔️ What happens here?
Inside .then():
return MakePayment();
👉 Yes — MakePayment() is called
👉 And whatever it returns is returned from this .then()
Yes — calling and return Both happen in the same .then() block.
*/
function generateInvoice() {
    return new Promise((resolve) => {
        setTimeout(() => resolve("generate invoice"), 1000);
    });
}

createOrder()
    .then((res) => {
        console.log(res);
        return MakePayment();
    })
    .then((res) => {
        console.log(res);
        return generateInvoice();
    })
    .then((res) => {
        console.log("err");
        console.log(res);
    })
    .catch(err => {
        console.log("err");
    });


/*
What is new Promise(...)?
Promise is a built-in JavaScript object used to handle asynchronous operations (like API calls, timers, etc.).
When you write:
new Promise(...)
you are creating a new promise object.

2. What is (resolve) => { ... }?
This is called the executor function.
👉 When a Promise is created, JavaScript immediately executes this function.
It receives two arguments:
(resolve, reject)


resolve → used when the operation is successful


reject → used when the operation fails


In your case, you only used resolve.

3. What does resolve do?
resolve() is a function that:
👉 marks the promise as "fulfilled" (success)
👉 passes a value to .then()

4. Your full code explained
function createOrder() {    return new Promise((resolve) => {        setTimeout(() => resolve("resolve the promise"), 1000);    });}
Step-by-step:


createOrder() is called


It returns a Promise immediately


Inside the promise:


setTimeout runs for 1 second




After 1 second:
resolve("resolve the promise")
→ Promise becomes fulfilled
→ Value "resolve the promise" is returned



5. How it's used
createOrder().then((data) => {    console.log(data);});
Output after 1 second:
resolve the promise

6. Simple analogy
Think of a Promise like ordering food 🍔:


You place an order → new Promise(...)


Kitchen prepares → async work (setTimeout)


Food ready → resolve("your order")


You receive → .then(...)



7. Important point
👉 This part:
return new Promise(...)
means:

"I am returning something that will give you the result later, not immediately."


If you want, I can next show:


resolve vs reject with real examples


OR convert this into async/await (very important for interviews)


*/
/*
  Thing	Happens when?
Promise object creation	✅ Immediately
Promise returned	✅ Immediately
Async work (setTimeout)	⏳ Later
resolve() execution	⏳ After 1 sec
Final value available


*/