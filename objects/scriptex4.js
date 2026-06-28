/* qn4 json.stringfy and json.parse */

const user={
   name:'pooja',
   age:'25',
};
const strObj=JSON.stringify(user); // it converts string format
console.log(strObj.name); // undefined (string not found so undefined)

console.log(JSON.parse(strObj)); //{name:pooja age:25} 
 

localStorage.setItem("test",strObj);
console.log(localStorage.getItem("test"));
console.log(JSON.parse(localStorage.getItem("test")));


localStorage.setItem("test", JSON.stringify(user));
console.log(localStorage.getItem("test"));
console.log(JSON.parse(localStorage.getItem("test")));




/*Step 1: What JSON.stringify(user) does

JSON.stringify() converts a JavaScript object → into a JSON string.

So after this line:

const strObj = JSON.stringify(user);


✅ strObj will be:

'{"name":"pooja","age":"25"}'  // a string, not an object


That’s why strObj.name is undefined, because strings don’t have a .name property.

Step 2: What JSON.parse(strObj) does

Now, this line:

console.log(JSON.parse(strObj));


takes that JSON string and converts it back into a JavaScript object.
So it reverses the effect of stringify.

Internally it’s like:

'{"name":"pooja","age":"25"}'  →  { name: "pooja", age: "25" }


So the output will be:

{ name: 'pooja', age: '25' }
 */



