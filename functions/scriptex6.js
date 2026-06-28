function loop(x)
{
    if(x>=10)
    {
       return;
    }
    loop(x+1); // the recursive call
    console.log(" "+x);
}
loop(0);


/*Key idea:

This is recursion, and the console.log happens after the recursive call.
So the values print in reverse order as the stack unwinds.
*/
/*
Step-by-step execution

loop(0) calls loop(1)

loop(1) calls loop(2)

...

loop(9) calls loop(10)

loop(10) hits the condition x >= 10 and returns without printing

Now the stack unwinds:

After loop(10) returns → console.log(9)

Then console.log(8)

Then console.log(7)

...

Finally console.log(0)
*/





/*
1. The Code
function loop(x)
{
    if(x >= 10)
    {
       return;
    }

    loop(x + 1); // recursive call

    console.log(" " + x);
}

loop(0);
2. What is happening in this code?

This function uses recursion.

Recursion means:

A function calling itself until a condition becomes true.

Here the base condition is:

if(x >= 10)
{
   return;
}

So the recursion stops when x becomes 10.

3. Important Concept Here

The key thing is where the console.log() is placed.

loop(x + 1);
console.log(x);

Since console.log() is after the recursive call, the printing happens while the function calls are returning (unwinding the stack).

This means values will print in reverse order.

4. Step-by-Step Execution

We start with:

loop(0)
Call Stack Growing
loop(0)
  -> loop(1)
       -> loop(2)
            -> loop(3)
                 -> loop(4)
                      -> loop(5)
                           -> loop(6)
                                -> loop(7)
                                     -> loop(8)
                                          -> loop(9)
                                               -> loop(10)

Now when:

loop(10)

Condition becomes true:

if(x >= 10)
return;

So the recursion stops here.

5. Stack Unwinding (Printing Starts)

Now the function returns backwards.

loop(9) resumes
console.log(9)

loop(8) resumes
console.log(8)

loop(7) resumes
console.log(7)

loop(6) resumes
console.log(6)

loop(5) resumes
console.log(5)

loop(4) resumes
console.log(4)

loop(3) resumes
console.log(3)

loop(2) resumes
console.log(2)

loop(1) resumes
console.log(1)

loop(0) resumes
console.log(0)
6. Final Output
9
8
7
6
5
4
3
2
1
0
7. Visualization (Very Important)
Function Calls
0 → 1 → 2 → 3 → 4 → 5 → 6 → 7 → 8 → 9 → 10
Printing Happens While Returning
9 → 8 → 7 → 6 → 5 → 4 → 3 → 2 → 1 → 0
8. If console.log() was above recursion

Example:

function loop(x)
{
    if(x >= 10)
    {
       return;
    }

    console.log(x);
    loop(x + 1);
}

loop(0);

Output would be:

0
1
2
3
4
5
6
7
8
9

Because printing happens before recursion.

9. Real Interview Explanation (Simple)

You can say:

The function recursively calls itself until x becomes 10. Because the console.log() statement is placed after the recursive call, the values are printed during the stack unwinding phase, resulting in output from 9 down to 0.
*/


/*1. First Understand: console.log runs AFTER recursion

Inside the function:

loop(x+1)
console.log(x)

So JavaScript will:

1️⃣ Call the next function first
2️⃣ Then execute console.log(x) when the function returns

2. Function Calls Go Forward First

When you run:

loop(0)

The function keeps calling itself.

loop(0)
loop(1)
loop(2)
loop(3)
loop(4)
loop(5)
loop(6)
loop(7)
loop(8)
loop(9)
loop(10)

Now when x = 10:

if(x >= 10)
return;

So recursion stops here.

⚠️ Notice something important:
Until now no console.log has executed yet.

3. Now Stack Starts Returning (Backtracking)

Now JavaScript goes backwards.

Step 1

We return to:

loop(9)

Now it executes:

console.log(9)

Output:

9
Step 2

Return to:

loop(8)

Execute:

console.log(8)

Output:

9
8
Step 3

Return to:

loop(7)

Output:

9
8
7

This continues until:

loop(0)

Final Output:

9
8
7
6
5
4
3
2
1
0
4. Why console.log runs every time?

Because every recursive call has its own function execution.

You actually created 10 function calls:

loop(0)
loop(1)
loop(2)
loop(3)
loop(4)
loop(5)
loop(6)
loop(7)
loop(8)
loop(9)

Each function contains:

console.log(x)

So when the stack returns, each function prints its own x value.

5. Simple Visualization

Call stack growing:

loop(0)
  loop(1)
    loop(2)
      loop(3)
        loop(4)
          loop(5)
            loop(6)
              loop(7)
                loop(8)
                  loop(9)
                    loop(10) -> stop

Now returning:

loop(9) -> print 9
loop(8) -> print 8
loop(7) -> print 7
loop(6) -> print 6
loop(5) -> print 5
loop(4) -> print 4
loop(3) -> print 3
loop(2) -> print 2
loop(1) -> print 1
loop(0) -> print 0
6. One Important Rule of Recursion

⭐ Code before recursion → executes while going down

⭐ Code after recursion → executes while coming back

Example:

function loop(x){
   console.log(x);  // before recursion
   loop(x+1);
}

Output:

0 1 2 3 4 5 6 7 8 9

But your code prints after recursion, so it reverses.

✅ Final Reason

It prints 9 → 0 because:

Recursive calls go from 0 → 10

Printing happens when functions return

Returning happens from 9 → 0

If you want, I can also show you a very easy trick to solve any recursion output question in interviews in 5 seconds (very useful for frontend interviews). 🚀

Is this conversation helpful so far*/