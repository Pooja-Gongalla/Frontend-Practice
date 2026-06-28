/*question 2 what is apply */


var obj = { name: "Pooja" };

function Hello(age, profession) {
    return "Hello" + this.name + "my age is" + age + "the profession is" + profession;
}
console.log(Hello.call(obj, 25, "engineer")); /*exactly same as the call but here the arguments will take as in form of array
