const arr = [1, 2, 3, 4];

// 1️⃣ copyWithin directly (mutates original array)
const arr1 = arr.copyWithin(0, 1, 2);

// 2️⃣ Using slice() to avoid mutating original reference
const arr2 = arr.slice().copyWithin(0, 1, 2);

// 3️⃣ Using spread operator to avoid mutating original reference
const arr3 = [...arr].copyWithin(0, 1, 2);

console.log("arr  :", arr);
console.log("arr1 :", arr1);
console.log("arr2 :", arr2);
console.log("arr3 :", arr3);