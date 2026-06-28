
/*Time optimization */
/*function find(index)
{
    let a=[];
    for(let i=0;i<1000000;i++)
    {
        a[i]=i*i;
    }
  console.log(a[index]);
}
console.time("6");
find(6);
console.timeEnd("6");
console.time("12");
find(12);
console.timeEnd("12"); */

/*
⏳ 3. What is console.time() and console.timeEnd()?

These functions measure how long your function takes to run.
*/

/*The output 6: 0ms is printed because of this line:

console.timeEnd("6");
*/


/*✅ Why console.time("6") does NOT print anything

Because console.time() only starts a timer.
It does not display anything in the console.

It simply tells JavaScript:

“Start measuring time now for the label 6.”

That’s all.

🛑 console.time() = Start timer
🟢 console.timeEnd() = Stop timer + Print output

console.timeEnd("6") prints something because it stops the timer AND prints the total time taken.
*/

/*console.timeEnd("12"); - this time changing

The timer output changes because computer speed is not constant.
Different system conditions make the code run slightly faster or slower each time

*/



/*below code closures useful for Time optimization */
function find(index)
{
    let a=[];
    for(let i=0;i<1000000;i++)
    {
        a[i]=i*i;
    }
    return function(index)
    {
         console.log(a[index]);
    };

}
const closure=find();
console.time("6");
closure(6);
console.timeEnd("6");
console.time("12");
closure(12);
console.timeEnd("12");


/*
   Important points:

The returned function remembers the array a

Even though find() has finished, a is kept alive

This is the closure

Now:

const closure = find();


means:

👉 closure is now this inner function:

function(index) {
    console.log(a[index]);   // a is remembered by closure!
}


And a is stored in memory.


KEY POINT:
find() runs ONLY ONCE
and creates array a ONLY ONCE

After that, you use closure() to read values from the array without recalculating it.

*/


/*find() runs → makes huge array → returns inner function with closure  
closure(6) → prints a[6] → no recomputation  
closure(12) → prints a[12] → no recomputation  

STEP 4 → First timer runs
console.time("6");
closure(6);
console.timeEnd("6");

What happens?
4.1 console.time("6")

Starts a timer named "6".
It prints nothing.

4.2 closure(6)

Jumps into the inner function:

console.log(a[6]);


Since:

a[6] = 36


It prints:

36


This is extremely fast (no big loop now).

4.3 console.timeEnd("6")

Stops the timer and prints:

6: 0ms


(or maybe 0.01ms)

Because:

Array was already created

You just accessed one element → super fast
*/