// Write a function named greet that prints "Hello, World!" to the console.

function greet(){
    console.log("Hello, World!");
}

greet();

// Create a function addNumbers(a, b) that returns the sum of two numbers.

function addnumbers(a, b){
    return a+b;
}

console.log(addnumbers(2,3));

// Write a function square(num) that returns the square of a number.

function square(num){
    return num*num;
}

console.log(square(2));

// Create a function welcome(name = "Guest") that prints:

function welcome(name = "Guest"){
    console.log(`Welcome ${name}`)
}

welcome("Omer");

// Convert this function into an arrow function:
// function multiply(a, b) {
//    return a * b; }

const multiply = (a, b) => {
    return a*b;
}

console.log(multiply(2,2));

// Even or Odd Checker

function evenOrOdd(num){
    if(num % 2 === 0){
        return "True";
    }
    else{
        return "False";
    }
}

console.log(evenOrOdd(2));

// Maximum of Three Numbers

function findMax(a,b,c){
     return Math.max(a,b,c)
}

console.log(findMax(1,2,3));


// Array Sum
function sumArray(...arr)
{
    let sum = 0;
    for(let a of arr)
    {
        sum += a;
    }
    return sum;
}
console.log(sumArray(1,2,3,4,5));



function calculate(a, b, callback)
{
    console.log("Calculate is called");
    return callback(a, b);
}

function add(a ,b)
{
    return a+b;
}

const result = calculate(1,2,add);
console.log(result);
