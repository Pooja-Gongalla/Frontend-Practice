/* interview output based questions */

const obj =
{
    a: "one",
    b: "two",
    a: "three",
};
console.log(obj);
//if we have the same name then firt key will be replaced and it will be
//still in 1st position with the last specified value


/*qn2-create a function multiplyByTwo(obj) that multiplies all numeric property value of nums by 2*/

let nums = {
    a: 100,
    b: 200,
    title: "My nums",
};

multiplyByTwo(nums);

function multiplyByTwo(obj) {
    for (key in obj) {
        if (typeof obj[key] === "number") {
            obj[key] *= 2;
        }
    }
}
console.log(nums);



/* qn3- 
   the object can not convert to key unless it is the string
   when it tries to convert it become object object
   both acts as key over here
*/

// const a={};
// const b={key:"b"};
// const c={key:"c"};

// a[["object object"]]=123;
// a[["object object"]]=456
// console.log(a);




// const a={};
// const b={key:"b"};
// const c={key:"c"};

// a[b]=123;
// a[c]=456
// console.log(a);



const a={};
const b={key:"b"};
const c={key:"c"};

a[b]=123;
a[c]=456
console.log(a[b]);

/*Step 1: Object keys in JavaScript

When you use an object ({}) as a key in another object, JavaScript automatically converts that key into a string — because object keys must be strings or symbols.

So when you write:

a[b] = 123;


JavaScript converts b to a string using its toString() method.

🧩 Step 2: What happens when b and c are converted to strings?

Let’s check:

console.log(String(b)); // "[object Object]"
console.log(String(c)); // "[object Object]"


✅ Both b and c are objects, and by default, their toString() method returns "[object Object]".

⚙️ Step 3: Key collisions

So, when you do:

a[b] = 123;


it becomes effectively:

a["[object Object]"] = 123;


Then when you do:

a[c] = 456;


it becomes:

a["[object Object]"] = 456;


👉 The same key ("[object Object]") is used for both — so the second one overwrites the first value.

🧾 Step 4: Final result

Now:

console.log(a[b]); // same as a["[object Object]"]


Hence, the output is:

456

✅ Bonus Tip:

If you want to use objects as keys without collision, use a Map instead of a plain object:

const a = new Map();
const b = { key: "b" };
const c = { key: "c" };

a.set(b, 123);
a.set(c, 456);

console.log(a.get(b)); // 123
console.log(a.get(c)); // 456
*/
















