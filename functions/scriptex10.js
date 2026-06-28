const a=["abc","defghi","hdgsa","faaf"];

const a3=a.map(function(s)
{
   return s.length;
});
console.log(a3);

const a2=a.map((s)=>s.length)
console.log(a2);


// function Person() {
//     this.age = 0;
//     setInterval(function growUp() {
//           this.age++;//`this` properly refers to the person object
//     }, 1000);
// }
// const p=new Person();

// You must use new because Person is a constructor function and new creates the object and binds this correctly.


/*Why it fails?
 vvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvv
Inside setInterval, the function growUp has its own this.
That this does NOT refer to the Person object — it refers to the global object (window in browser or global in Node).

So this.age++ is NOT increasing the Person’s age.

✅ Correct Version (Using Arrow Function)

Arrow functions do NOT create their own this.
They use the surrounding (Person) this.

function Person() {
    this.age = 0;

    setInterval(() => {
        this.age++;
        console.log(this.age);
    }, 1000);
}

const p = new Person();


Now this.age correctly updates every second.
*/

/*
You must call it like this:

const p = new Person();


because Person is a constructor function, and new gives it a brand-new object to work with.
Here’s the simplest explanation.

⭐ Why you must use new Person() — in simple words

Because you want to create an object from the function.

new does 4 important things automatically:

Creates an empty object → {}

Sets this inside the function to that new object

Adds properties to that object (like this.age = 0)

Returns that object

So:

const p = new Person();


creates a Person object like:

p = { age: 0 }


and starts the interval.

❌ If you call it without new:
Person();


Then:

No object is created

this will refer to the global object, not your Person

age will not be stored inside Person

Your program will behave incorrectly
*/