/* Below one explain about the call   


1)
var obj={name:"pooja"};
function Hello()
{
    return "Hello"+this.name; // here we can't access the name    

}
console.log(Hello());
*/

//to access the above name value we wil call

var obj={name:"pooja"};
function Hello()
{
    return "Hello" + this.name;   

}
console.log(Hello.call(obj)); //here the name will print

/*
. Object creation
var obj = { name: "pooja" };

You created an object with a property:

obj.name → "pooja"
2. Function definition
function Hello() {
    return "Hello" + this.name;
}
This function uses this.name
But this is not fixed yet — it depends on how the function is called
3. Function call using .call()
Hello.call(obj)

This is the most important part.

👉 .call() does two things:

Calls the function immediately
Sets this = obj

So internally, it behaves like:

this → obj
4. Inside the function

Now execution enters:

return "Hello" + this.name;

Since:

this = obj

So:

this.name = obj.name = "pooja"

👉 Final result:

"Hello" + "pooja" = "Hellopooja"
5. Output
console.log("Hellopooja");
*/
//3
/*
var obj={name:"Pooja"};

function Hello(age)
{
    return "Hello"+this.name +"my age is"+age;
}
console.log(Hello(25)); //pass the param
*/

//4) a list of arguments passed to a menthod

var obj={name:"Pooja"};

function Hello(age)
{
    return "Hello"+this.name +"my age is"+age;
}
console.log(Hello.call(obj,24)); //a list of arguments passed to the method


