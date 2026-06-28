const fruits=["Apple","banana"];
console.log(fruits.length);
 const fruits2=new Array("apple","banana");
console.log(fruits2.length);
const fruits3="Apple, Banana, orange".split(",");
console.log(fruits3.length);
const fruits4=["Apple","Banana"];
const fruitstring=fruits.join(" ,");
console.log(fruitstring);

const oranges=["one","two","three"];
console.log(oranges[0]);
console.log(oranges[1]);
console.log(oranges[oranges.length-1]);
console.log(oranges[10]);

console.log(oranges.indexOf("two"));
console.log(oranges.includes("one"));
const orangeslate=oranges.push("four");
console.log(orangeslate);
console.log(oranges);
const removedItem=oranges.pop();
console.log(removedItem);
