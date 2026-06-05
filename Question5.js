//Complete all parts using the array of objects below.

const employees = [
  { name: 'Kagiso',  department: 'Engineering', salary: 35000 },
  { name: 'Zanele',  department: 'Marketing',   salary: 28000 },
  { name: 'Bongani', department: 'Engineering', salary: 42000 },
  { name: 'Priya',   department: 'HR',          salary: 31000 },
];

//5.1  Write a function called getNames that takes the employees array as a parameter and returns an array containing only the names of all employees. Call the function and print the result.  [2]
function getNames(employees){
    return employees;
}
console.log(getNames(employees['name']));

//5.2  Write a function called getEngineeringStaff that loops through the employees array and prints the name and salary of every employee who works in the 'Engineering' department. Use an if statement inside your loop.  [3]
function getEngineeringStaff() {
for (name in employees){}    
}