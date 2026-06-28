//shadowing concept 
let count=0;

(function printCount(){
   
      if(count==0)
      {
          let count=1;
          console.log(count);
      }
      console.log(count);
})();


/*Your code
// shadowing concept 
let count = 0;

(function printCount() {

  if (count == 0) {
    let count = 1;
    console.log(count);
  }

  console.log(count);
})();

1️⃣ Global scope
let count = 0;


A variable count is created in the global scope

Value = 0

2️⃣ IIFE (function scope)
(function printCount() {
   ...
})();


This function creates a new function scope

BUT it does not declare its own count

So inside the function, count refers to the global count

At this point:

global count = 0

3️⃣ if (count == 0)
if (count == 0) {


JavaScript looks for count

No local count in function

Finds global count = 0

Condition is true

4️⃣ Inside the if block (KEY PART 🔥)
let count = 1;
console.log(count);


Here’s what happens:

let count = 1 creates a new variable

This count is block-scoped to the if block

It shadows the outer count

So now:

Inside if-block → count = 1 (new variable)
Outside if-block → count = 0 (original variable)

Output here:
console.log(count); // 1


✔️ Prints 1

5️⃣ After the if block
console.log(count);


The block-scoped let count = 1 is destroyed

JavaScript now sees only the global count

Value is still 0

Output here:
console.log(count); // 0


✔️ Prints 0

🖨 Final Output
1
0

🧠 Mental model (very important)

Think of it like two different boxes:

Global box:
count = 0

If-block box:
count = 1   (temporary, shadows global)


Once you exit the if block, the inner box disappears.

⭐ Interview one-liner

The let count inside the if block shadows the outer count, so changes inside the block do not affect the outer variable.
yyy
⚠️ Common mistake

People expect this output:

1
1   ❌


But that would only happen if you did NOT use let inside the block.

Example:

count = 1;  // no let


*/