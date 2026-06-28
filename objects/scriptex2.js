const user={
    name:'abc',
    idno:1233,
    "i like this video":true, //another way to access the properties inside the object. 
    //to add this property keep the "i like this video" property incide the double quotes
}
console.log(user);  
console.log(user["i like this video"]); //to access it i should keep inside the square brackets 

delete user["i like this video"];
console.log(user);




/* adding the dynamic key value pairs to an object */


const user1=
{
    name:'sdgadj',
    idnum:17521,
    "adding dynamic key value pairs":true,
}
for(key in user1)
{
console.log(user1[key]);  //here it will print the values
//this is how we need to iterate through an
//  object

}






