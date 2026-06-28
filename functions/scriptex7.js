const name = "Pooja";
const age = 25;
const no = 13;
function add() {
    return age + no;
}
console.log("Addition",add());
function getData() {
   const num1=10;
   const num2=20;
   function mutl()
   {
    console.log("Multiply",num1*num2);
   }
     return mutl();
}
console.log(getData());


