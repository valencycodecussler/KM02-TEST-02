
//3.1  Write a function called greetUser that takes one parameter (name) and returns the string 'Hello, [name]! Welcome.'  Then call the function with your own name and print the result.  [2]
function greetUser(name) {
 return name;
}
console.log("Hello" + "" + greetUser("Gerald") +"!" +",Welcome");

//3.2  Write a function called addNumbers that accepts TWO parameters and returns their sum. Call it with the numbers 15 and 28 and log the result.  [2]
function addNumbers(value1,value2) {
    return value1 + value2;
}
console.log(addNumbers(15,28));

//3.3  Write a function called isEven that takes a number and returns true if it is even, and false if it is odd. (Hint: use the % operator)  [1]
function isEven(number) {
    if (number %2 === 0) {
        console.log(true);
    } else{
        console.log(false);
    }    
};
(isEven(28));