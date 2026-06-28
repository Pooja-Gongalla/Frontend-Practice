const students=
[
    {name:"Pooja", rollno:11, marks:60},
    {name:"Roja", rollno:12, marks:80},
    {name:"Teja", rollno:13, marks:90},
]
 const totalmarks=students.map((stu)=> {
    if(stu.marks<60)
    {
        stu.marks+=20;
    }
    return stu;
 })

   .filter((stu)=>stu.marks>0).reduce((acc,curr)=>acc+curr.marks,0);

console.log(totalmarks);


