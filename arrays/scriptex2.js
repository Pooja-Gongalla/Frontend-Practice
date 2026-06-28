let fruits=["apple","banana","orange"];
// fruits.length=2;
console.log(Object.keys(fruits));
console.log(fruits.length);

const colors=["red","yellow","orange"];
colors[5]="purple";
colors.forEach((item,index)=>{
   console.log(`${item} : ${index}`);
});
colors.reverse();

 
colors[5]="purple";
const iterator=colors.keys();
for(const key of iterator)
{
    console.log(`${key} : ${colors[key]}`);
}
const colorrev=colors.toReversed();
console.log(colorrev);


