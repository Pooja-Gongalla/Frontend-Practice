// function myFunc(myObject)
// {
//     myObject.make="Pooja";
// }
// const myCar={
//     make:"Honda",
//     age:"20",
   

// };

//  console.log(myCar.make);
//  myFunc(myCar);
//  console.log(myCar.make);


function myData(theArr)
{
      theArr[0]=20;
}
 const arr=[45];
 console.log(arr[0]);
 myData(arr);
 console.log(arr[0]);


/*1️⃣ Step 1: Function Creation
function myData(theArr)
{
      theArr[0] = 20;
}

Here we create a function called myData.

It takes one parameter:

theArr

Inside the function we change the first element of the array.

theArr[0] = 20

This means:

👉 Change index 0 value to 20

2️⃣ Step 2: Array Creation
const arr = [45];

Now JavaScript creates an array.

Memory looks like this:

arr → [45]
        ↑
      index 0
3️⃣ Step 3: First Console
console.log(arr[0]);

We print the value at index 0.

Output:

45

Because the array is still:

[45]
4️⃣ Step 4: Function Call
myData(arr);

Here we pass arr into the function.

Important concept:

⚡ Arrays are passed by reference in JavaScript

This means the function does not create a copy.

Instead:

arr and theArr point to the same array

Memory now looks like this:

arr --------\
             → [45]
theArr -----/

Both variables refer to the same array in memory.

5️⃣ Step 5: Inside Function

Inside the function this line runs:

theArr[0] = 20;

Since theArr and arr point to the same array, the value changes.

Now memory becomes:

arr --------\
             → [20]
theArr -----/

The original array is modified.

6️⃣ Step 6: Second Console
console.log(arr[0]);

Now we print the updated value.

Output:

20
*/