const cart=[
     {item:"Laptop",price:4000, quantity:1},
       {item:"desktop",price:5000, quantity:2},
       {item:"mouse",price:500, quantity:3},

];
let total=0;
cart.forEach(product=>{
    total+=product.price*product.quantity;

});
console.log(total);
