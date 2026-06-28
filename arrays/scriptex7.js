const fruits =["abc","def","hij","pooja"];
const start=-3;
const removeditems=fruits.splice(start);
console.log(removeditems);

const fruits1=["one","two","three","four"];
const startin=2;
console.log(fruits1.splice(startin));

const fruits2 = ["Apple", "Banana"];
const removedItem = fruits2.shift();
console.log(fruits2);
// ["Banana"]
console.log(removedItem);


const items=["1","2","3","4"];
const index=0;
const deleteCount=3;
const removedItems=items.splice(index,deleteCount);
console.log(items);
console.log(removedItems);

const fruitsitems=["banana","apple"];
const newlist=fruitsitems.unshift("straberry");
console.log(newlist);
console.log(fruitsitems);


//delete multiple items
const deletemul=["one","two","three","four"];
const indetstr=1;
const deleteindex=2;
const deletedlist=deletemul.splice(indetstr,deleteindex);
console.log(deletedlist);





