function fetchUser()
{
     return new Promise((resolve,reject)=>
      {
        setTimeout(()=>
        {
              resolve({name:"pooja", age:25});
        },3000);
      });
}
console.log("The data");
fetchUser()
.then(data=>
{
    console.log("the user");
    console.log("the data is", data);
})
.catch(err=>
{
    console.log("error");
})
.finally(()=>
{
    console.log("completed");
});

/*
After 3 seconds:

resolve({name:"pooja", age:25});

Now .then() gets triggered:

.then(data => {
    console.log("the user");
})

👉 Here:

data = { name: "pooja", age: 25 }
But you are NOT printing it, just printing "the user"
🔹 So output will be:
The data
(the 3 sec delay)
the user
completed
*/

