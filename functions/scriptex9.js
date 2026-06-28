function Display(name,...args)
{
    return args.map((x)=>name*x);
}
const myData=Display(2,1,2,3);
console.log(myData);


/*Your Code
function Display(name, ...args) {
    return args.map((x) => name * x);
}

const myData = Display(2, 1, 2, 3);
console.log(myData);

✅ Why does calculation start from the second value (1,2,3)?

Because of rest parameters (...args).

✔ When you call:
Display(2, 1, 2, 3)


JavaScript assigns:

name = 2 → first argument

args = [1, 2, 3] → rest of the arguments

So internally it looks like:

name = 2
args = [1, 2, 3]

✅ What map() does

You run:

args.map((x) => name * x)


That means:

Take each value inside [1, 2, 3]

Multiply it by name (which is 2)

Produce a new array

So it calculates:

2 * 1 = 2

2 * 2 = 4

2 * 3 = 6

🎉 Final Output
[2, 4, 6]

⭐ Why the first argument is NOT included?

Because:

Only the first argument goes into name

All remaining arguments go into args because of ...args

This is exactly how rest parameters work.
*/