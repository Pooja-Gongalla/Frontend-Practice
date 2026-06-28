const promise=new Promise((resolve,reject)=>
{
     const success=false;
     if(success)
     {
        resolve("Data fetched successfully");
     }
     else
      {
        reject("Error handled");
      }


    });
      promise.then(res=>console.log(res))
      .catch(err=>console.log(err));



fetch("https://jsonplaceholder.typicode.com/users")
.then(response=>response.json())
.then(data=>console.log(data))
.catch(error=>cosole.log(error));


