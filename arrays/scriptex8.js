
const fruits=["apple","banana","mango"];
fruits.forEach((item, index, arry)=>
{
  console.log(item, index);
});
const books=["novel","ramayan","sita"];

const combine=fruits.concat(books);
console.log(combine);


const copy2=fruits.slice();
console.log(copy2);

const copy3=Array.from(fruits);
console.log(copy3);

const copy4=[...fruits];
console.log(copy4);