function changeAgeAndReference(person)
{
    person.age=25;
    person={
        name:'john',
        age:50,
    };
    return person;
}
const personObj1={
    name:"alex",
    age:0,
};
const personObj2=changeAgeAndReference(personObj1);
console.log(personObj1);
console.log(personObj2);


/*Absolutely — I’ll explain it step by step, line by line, with a memory diagram type explanation so you understand how JavaScript executes this code.


---

✅ Code (for reference)

function changeAgeAndReference(person) {
    person.age = 25;

    person = {
        name: "John",
        age: 50
    };

    return person;
}

const personObj1 = {
    name: "Alex",
    age: 30
};

const personObj2 = changeAgeAndReference(personObj1);

console.log(personObj1);
console.log(personObj2);


---

🔍 JavaScript Execution — Step by Step


---

STEP 1

const personObj1 = {
    name: "Alex",
    age: 30
};

A new object is created in memory.

personObj1 stores a reference (pointer) to that object.


Let’s represent it like this:

personObj1 → { name: "Alex", age: 30 }


---

STEP 2

const personObj2 = changeAgeAndReference(personObj1);

We call the function and pass personObj1.

➡ Inside the function, the parameter person receives the reference of the same object.

person (inside function) → refers to → { name: "Alex", age: 30 }
personObj1 (outside function) → refers to → { name: "Alex", age: 30 }

Both variables are pointing to the same memory location.


---

STEP 3

Inside the function:

person.age = 25;

Because person refers to the same object as personObj1, this line modifies the actual object in memory.

Now the object becomes:

{ name: "Alex", age: 25 }


---

STEP 4

Next line:

person = {
    name: "John",
    age: 50
};

⚡ This is the MOST IMPORTANT part.

Here, you're assigning a new object to the local variable person.

This does NOT change the original object.

It just changes where the local variable person is pointing.


So now memory looks like this:

personObj1 → { name: "Alex", age: 25 } ✅ original object
person → { name: "John", age: 50 } ✅ new object (only inside function)


---

STEP 5

return person;

The new object { name: "John", age: 50 } is returned.

That returned object gets stored into personObj2.


personObj2 → { name: "John", age: 50 }


---

✅ Final Output

console.log(personObj1);

prints:

{ name: "Alex", age: 25 }

> Because person.age = 25 changed the real object.



console.log(personObj2);

prints:

{ name: "John", age: 50 }

> Because function returned the newly created object.




---

🔑 Key Understanding

Action Affects original object? Reason

person.age = 25 ✅ YES modifying a property of the referenced object
person = {...} ❌ NO assigning a new object breaks the reference



---

✔ Final One-Liner

> JavaScript passes object references by value.
Changing properties affects the original object, but assigning a new object does not.




---

If you'd like, I can also draw a memory diagram with arrows so it's easier to visualize.
Just say: "Show memory diagram" 

*/