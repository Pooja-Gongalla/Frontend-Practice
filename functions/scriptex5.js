
// console.log(square(5));
// function square(n)
// {
//    return n*n;
// }
// This code runs without any error, despite the square() function being called before it's declared. This is because the JavaScript interpreter hoists the entire function declaration to the top of the current scope, so the code above is equivalent to:

function square(n)
{
   return n*n;
}

console.log(square(5));

// Function hoisting only works with function declarations — not with function expressions. The following code will not work:

// console.log(square(5))
// const square=function(n)
// {
//     return n*n;
// }
/*
output
scriptex5.js:18 Uncaught ReferenceError: Cannot access 'square' before initialization
*/