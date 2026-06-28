/*Event Handling With Saved State

Closures allow event handlers to keep correct values.

Benefit:

handlers remember values even after UI changes
*/
function handleFun()
{
    return function()
    {
    console.log("Hello Event handle example");
    }

}
const handle=handleFun();
handle();



/*Quick summary (in 3 bullets)

handleFun() is called and returns an inner function.

That returned function is assigned to the variable handle.

Calling handle() executes the inner function and logs the message.
*/