const user={
    name:"pooja"
};
function greet()
{
    console.log("hello"+this.name);
}
greet.call(user);