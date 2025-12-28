// Normal function 
function sum (a, b){
    return a+b;
}

// const result = sum(20,20);
// console.log(result);

const sum3 = function (num1, num2){
    return num1 + num2;
}

// console.log(sum3(30, 22));


// Arrow Function 

// single line arrow function
const sum4 = (num1, num2) => num1 + num2; // do not need to use return keyword in single line arrow
// console.log(sum4(15,15)) 

// multiple line arrow function
const sum5= (num1, num2)=>{
    return num1 + num2; //  use second bracket then inside the bracket must be use return keyword for multiple line arrow, if you do not use return keyword output will be undefined
}

// console.log(sum5(20, 15))

const sum6 = (num1) => {
    console.log("hello", num1)
}

// sum6(10);

// practice 
const func = (n1, n2) => n1 + n2;
// console.log(func(23, 22))

const func1 = (n1, n2) => {
    return n1 * n2;
}

// console.log(func1(25,5))

const func2 = (n1, n2) => {
    n1 * n2; // output will be undefined 
}

// console.log(func2(25,5))