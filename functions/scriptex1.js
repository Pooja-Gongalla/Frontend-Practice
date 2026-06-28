/*const radius=[3,2,1,0];
const CalculateArea=function(radius) 
function CalculateArea(radius)
                                                                                                                                               
{
   const output=[];
   for(let i=0;i<radius.length;i++)
   {
        output.push(Math.PI*radius[i]*radius[i]);
   }
   return output;

}

function CalculateDiameter(radius)
                                                                                                                                               
{
   const output=[];
   for(let i=0;i<radius.length;i++)
   {
        output.push(2*radius[i]*radius[i]);
   }
   return output;

}
console.log(CalculateDiameter(radius));


/*Dont repeate above code and write it in a modular and functioal way */

/*
const radius=[1,3,2,5];
const area=function(radius)
{
    return Math.PI*radius*radius;
};
const Dia=function(radius)
{
    return 2*radius*radius;
}
const CalculateArea=function(radius,logic)
{
  let output=[];
  for(let i=0;i<radius.length;i++) /*rename radius to arr as well*/
 /* {
      output.push(logic(radius[i]));      
  }
   return output; 
}
console.log(CalculateArea(radius,area));
/*or    using map or above one almost same no difference*/
/*
console.log(radius.map(area));
*/
/*console.log(CalculateArea(radius,Dia));


/*CalculateArea is hof but the area and Dia are the callback functions here
  here the callback functions and hof are merge together and working 
*/

const radius=[3,2,1,0];
const area=function(radius)
{
    return 2*Math.PI*radius;
};
Array.prototype.Calculate=function(logic)
{
    const output=[];
    for(let i=0;i<this.length;i++)
    {
        output.push(logic(this[i]));
    }
    return output;
};

console.log(radius.Calculate(area));

/*Step 1:

radius.Calculate(area)

Step 2:

Inside Calculate:

this = radius = [3, 2, 1, 0]

Step 3:

The loop becomes:

i=0 → this[0] → 3
i=1 → this[1] → 2
i=2 → this[2] → 1
i=3 → this[3] → 0


So effectively you are doing:

output.push(area(3))
output.push(area(2))
output.push(area(1))
output.push(area(0))
*/