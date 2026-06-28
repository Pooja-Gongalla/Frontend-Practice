
/*Real-time use:

✔ Preparing data before rendering in React
✔ Formatting API response
 */

const users=[{id:1,name:"Ravi", Role:"Admin"},
    {id:2,name:"pooja", Role:"testing"},
];
const usersdata=users.map(user=>user.name);
console.log(usersdata);



const prices=[10,20,30,50];
const pricestax=prices.map(price=>price*20);
console.log(pricestax);


/*Filter
Real-time use:

✔ Access control
✔ Search filtersgg
✔ Firewall rule logic

*/

const Filterdata=[
{name:"Pooja",active:"true"},
{name:"teja",active:"false"},
];
const filterdetails=Filterdata.filter(data=>data.active);
console.log(filterdetails);


const ips=["10.1","11.5","10.53"];
const ipsfilterdata=ips.filter(ip=>ip.startsWith("10."));
console.log(ipsfilterdata);


/*Reduce 
Real-time use:

✔ Dashboard metrics
✔ Log analysis
✔ API data aggregation

*/

const reducedata=[
   {role:"Admin"},
   {role:"testing"},
   {role:"Admin"}''
];
const roleCount=reducedata.reduce((acc,user)=>{
    acc[user.role]=(acc[user.role] || 0)+1;
    return acc;

},[]);
console.log(roleCount);












/*
1️⃣ [] → Array (collection of items)

Use square brackets [] when you want to store multiple values in a list.

When to use []

When you have many items of the same type

When order matters

When you want to loop over values

Example
const numbers = [10, 20, 30];
const names = ["Ravi", "Amit", "Suresh"];


👉 In your code:

const users = [ ... ];


users is an array because it contains multiple users.

2️⃣ {} → Object (key–value pair)

Use curly brackets {} when you want to describe one thing with properties.

When to use {}

To represent a single entity

When data has key : value pairs

When order does not matter

Example
const user = {
  id: 1,
  name: "Ravi",
  role: "Admin"
};


👉 In your code:

{ id: 1, name: "Ravi", role: "Admin" }


Each user is an object because it describes one person with details.

3️⃣ Why both are used together here?
const users = [
  { id: 1, name: "Ravi", role: "Admin" },
  { id: 2, name: "Amit", role: "User" }
];


🔹 Array [] → holds multiple users
🔹 Object {} → holds details of one user

Think of it like:

[] → Register / List

{} → One form / One record

4️⃣ Simple rule to remember (very important 💡)
Situation	Use
Multiple items	[]
Single item with properties	{}
List of objects	[{},{},{}]
*/