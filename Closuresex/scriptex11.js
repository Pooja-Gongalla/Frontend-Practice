function curryingex(x)
{
  return function(y)
  {
     return x+y;
  };
}
const add5=curryingex(5);
console.log(add5(6));
   


/*5️⃣ Partial Application / Currying

Closures help create functions where some arguments are pre-filled.

✔ Benefit:

helps create reusable preconfigured functions

used in functional programming, React hooks

*/

/*function Tax(rate)
{
    return function(ammount)
    {
        return rate*ammount;
                                     
    }
}
const gst=Tax(0.8);
console.log(gst(1000));
console.log(gst(2000));
console.log();

*/