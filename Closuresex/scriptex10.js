/*
4️⃣ Function Factories (Creating Functions Dynamically)

Closures allow you to create functions that are customized with specific values.

Benefit:

Highly reusable

Cleaner and more modular code
*/
function Multiply(x)
{
     return function(y)
     {
        return x*y;
     };
}
const double=Multiply(2);
const triple=Multiply(3);
console.log(double(5));
console.log(triple(6));




