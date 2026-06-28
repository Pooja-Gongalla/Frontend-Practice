//by using below code we can access and delete 

const user={
    name:"Pooja",
    idno:1234,
};
user.name="Roadside";
console.log(user.name);
console.log(user);


delete user.idno;
console.log(user); 


//two
const func=(function (a){
     delete a;
     return a;

})(5);
console.log(func); //5 is output

