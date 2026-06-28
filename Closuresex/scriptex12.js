/*6️⃣ Memoization (Performance Optimization)

Closures allow caching values inside functions.

✔ Benefit:

Greatly improves performance

Used in React memoization, data caching
*/

 function memorization()
{
         let cache={};
        
         return function(y)
         {
             if (cache[y])
             { 
                return cache[y];
             }                                                                           

             cache[y]=y*y;
             return cache[y];
         };
}
const square=memorization();
console.log(square(6));
console.log(square(7));

/*
1️⃣ What is cache?
let cache = {};

cache is an object used to store previously calculated results.

Example structure:

cache = {
   6: 36,
   7: 49
}

This avoids recalculating the same value again.

This concept is called memoization (optimization technique).

2️⃣ The Line You Asked About
cache[y] = y * y;
What it does:

It stores the calculated square of y inside the cache object.

Think of it like saving results in memory.

Example when y = 6

Step:

y = 6

Calculation:

y * y = 36

This line executes:

cache[6] = 36

Now the object becomes:

cache = {
   6: 36
}

So we store the result for future use.

3️⃣ Why We Store It

Next time if the same number comes:

square(6)

This condition runs:

if (cache[y])

Since:

cache[6] = 36

It returns immediately:

return 36

So no recalculation happens.

4️⃣ Step-by-Step Execution
First Call
square(6)

Check:

cache[6] → undefined

So it calculates:

6 * 6 = 36

Stores:

cache[6] = 36

Returns:

36
Second Call
square(7)

Check:

cache[7] → undefined

Calculate:

7 * 7 = 49

Store:

cache[7] = 49

Now cache becomes:

cache = {
  6: 36,
  7: 49
}
5️⃣ If You Call Again

If we run:

square(6)

Now:

cache[6] → 36

So it directly returns:

36

No calculation.

6️⃣ Visual Representation
square(6)
   ↓
cache empty
   ↓
calculate 6*6
   ↓
store cache[6] = 36

Next time:

square(6)
   ↓
cache[6] exists
   ↓
return 36
7️⃣ Why This Is Powerful

Memoization improves performance.

Example heavy calculation:

Fibonacci
API calls
Expensive loops
React optimizations
8️⃣ Interview Definition

You can say:

Memoization is an optimization technique where the result of expensive function calls is stored in a cache so that future calls with the same inputs return the stored result instead of recomputing.
*/


