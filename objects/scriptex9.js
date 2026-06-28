const apiResponse={
   status:200,
    data:[
         {id:1, name:'pooja',role:'Frontend dev'},
         {id:2, name:'Ravi',role:'Backend dev'},
          {id:3, name:'Raja',role:'UI dev'},
    ],
};
const frontdev=apiResponse.data.filter(emp=>emp.role.includes("Frontend"));
console.log(frontdev);