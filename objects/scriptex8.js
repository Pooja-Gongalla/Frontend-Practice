const company={
       name:'TR Digital',
       employees:{
       emp1:{ name:'pooja', role:'frontend developer', salary:'5000'},
       emp2:{name:'Ravi',role:'fronted developer',salary:'40000'},

    }
}
console.log(company.employees.emp1.name);
for(let key in company.employees)
{
    console.log(`${company.employees[key].name}->${company.employees[key].role}`);
}



