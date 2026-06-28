function greet(name)
{
     setTimeout(()=>{
        console.log("Hello"+name);

     },1000);


}
greet("pooja");
/*Benefit:

asynchronous functions can access correct values

used in event handlers, timers, promises
*/