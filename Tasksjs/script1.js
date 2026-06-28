/*
function duplicate()
{
      const arr=[1,2,5,5,6];
      const unique=[...new Set(arr)];
      console.log(unique);
}
duplicate();
*/

/* 
function duplicate()
{
     const arr=[1,2,3,3,4,5,1];
     const result=[];
     for(let i=0;i<arr.length;i++)
     {
         if(!result.includes(arr[i]))
         {
             result.push(arr[i]);
         }
         
     }
          console.log(result);
}
duplicate();

*/

function Duplicate()
{
   const arr=[1,2,1,3,4,1,7];
   const data=arr.filter((item,index)=>
        {
            return arr.indexOf(item)===index;
        });     
       console.log(data);
   


}
Duplicate();
