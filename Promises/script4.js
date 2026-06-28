/*function getData()
{
    
    setTimeout(()=>
    {
        console.log("Data Received");
    }, 1000);

}
getData();
*/
function getData()
{
    return new Promise(resolve=>{
    setTimeout(()=>
    {
         resolve("Data fetched");
         console.log("Promise");
    },1000);
});       
    
}
getData();