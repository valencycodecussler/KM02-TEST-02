
//1.1  Add the name 'Zanele' to the END of the students array. Write the line of code.  [1]
const students = ['Thabo', 'Naledi', 'Sipho', 'Ayanda', 'Lerato'];
students.push("Zanele");
console.log(students);

//1.2  Write a line of code to print the length of the students array to the console after adding Zanele.  [1

console.log(students.length);

//1.3  Write a forEach loop that prints each student's name and their index number to the console. (e.g. 0: Thabo)  [2]

// students.forEach(name => {
//     console.log(students.at()[0,1,2,3,4])
    
// });

//1.4  Remove and print the LAST student from the array using a single built-in method.  [1]
console.log(students.pop());

