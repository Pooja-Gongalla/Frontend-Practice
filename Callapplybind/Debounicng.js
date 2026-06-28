



function Debouncing()
{
  
    useEffect(()=>
    {
       function getData()
        {
        setTimeout(()=>
        {
         const data=await fetch("https://dummyjson.com/products");
        const res=await data.json();
        console.log(res);
       },500ms);
         }
       getData();
    });



 return(
    <div>
        <input type="text" placeholder="please enter ip" />

    </div>
 )

}