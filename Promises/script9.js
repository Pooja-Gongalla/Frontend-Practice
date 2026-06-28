let counter=0;
const getData=()=>
{
    console.log("The api call data",counter++);
}
const Debouncing=function(fn,d)
{
    let timer;
    return function()
    {
    let context=this;
    let args=arguments;
    clearTimeout(timer);
     timer=setTimeout(()=> {
            getData.apply(context,arguments);
        },d);
    }
}
const output=Debouncing(getData,2000);

/*1. let context = this;
What it does:

It stores the current this value of the function.

Why needed?

Inside setTimeout, the value of this changes (or becomes window/undefined depending on strict mode).

So we store it and reuse it later.

Example
const obj = {
  name: "Pooja",
  printName: function () {
    console.log(this.name);
  }
};

obj.printName(); // Pooja

Now if you wrap it in setTimeout:

setTimeout(obj.printName, 1000); 
// ❌ undefined (this is lost)

To fix:

let context = this;
fn.apply(context);

So context ensures:
👉 original object reference is preserved

2. args = arguments;
What it does:

It stores all arguments passed to the function.

Why needed?

Because setTimeout runs later, and you need to pass the same arguments to your original function (fn).

Example
function greet(name) {
  console.log("Hello " + name);
}

Inside debounce:

return function () {
  let args = arguments;

  setTimeout(() => {
    fn.apply(context, args);
  }, d);
};

If you call:

output("Pooja");

Then:
👉 arguments = ["Pooja"]
👉 fn.apply(context, args) → greet("Pooja")

Why we use apply
fn.apply(context, args);
context → sets this
args → passes ar
guments as array-like
*/