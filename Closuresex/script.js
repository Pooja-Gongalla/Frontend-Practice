/*function outerClosureex()
{  
     const name="Roadside Coder";
     function innerClosureex()
     {
        /* console.log("Inner");   */
       /* alert(name)
     }
     innerClosureex();
}
const mydata=outerClosureex();
mydata();
*/

function outerClosureex()
{  
     const name="Roadside Coder";
     function innerClosureex(num)
     {
        /* console.log("Inner");   */
          console.log(name,num);
     }
     return innerClosureex;
}                                                          
outerClosureex()(5); /* first bracket returns the display name and second bracket calling the display name*/
