const property="first Name";
const name="Priyush Agarwal";
const user={
  firstName:"Priyush Agarwal",  
  property:name,
  [property]:name //add dynamic properties
};
console.log(user);
console.log(user.firstName);