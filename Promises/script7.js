const p=new Promise((resolve,reject)=>
{
  resolve("success");

});

/*p.then(console.log); or */   //all below lines are for how can i write this line
  p.then((result)=>{
    console.log(result);

})
//p.then(result=>console.log(result)); //arrow function

//Using async/await (modern approach)

async function handle()
{
      const result=await p;
      console.log(result);

}
handle();

//using named function

function handleResult(result)
{
    console.log(result);
}
p.then(handleResult);



p.then(

    result=>console.log(result),
    error=>console.error(error)
);

p.then(results=>console.log(results))
.catch(error=>console.log(error));




