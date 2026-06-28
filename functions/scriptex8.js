// function Outer(name)
// {
//     function inner()
//     {
//         return name;
//     }
//     return inner;
// }
// const myData=Outer("pooja");
// console.log(myData());


/*Name Conflix */


function Outer()
{
    const x=5;
    function inner(x)
    {
        return x*2;
    }
    return inner;
}
console.log(Outer()(10));

// ✅ 2. Now evaluate Outer()(10)

// This means:

// First call Outer() → gives you the inner function

// Then immediately call that returned function with 10

// So:

// Outer()(10)


// is the same as:

// inner(10)

/*console.log(myConcat(", ", "red", "orange", "blue"));
// "red, orange, blue, 
*/