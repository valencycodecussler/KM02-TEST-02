
//2.1  Given a variable const age = 17;, write an if/else statement that prints 'Access granted' if the age is 18 or older, and 'Access denied' otherwise.  [2]
const age = 17;
if (age>=18) {
    console.log('Acess granted');
}else{
    console.log('Acess denied');
};


//2.2  Given a variable const score = 72;, write an if / else if / else statement that prints one of these grades:  [3]

const score = 72;
if (score > 75){
    console.log('Distinction');
} else if (score > 60 && score < 74) {
    console.log('Merit');
} else if(score >50 && 59){
console.log('Pass');
} else if (score < 50){
    console.log('Fail');
};