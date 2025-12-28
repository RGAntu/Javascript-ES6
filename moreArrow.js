// normal function 
// normal function e regularly arguments emnei pawa jay
// function sum7(num1,num2){
//     console.log(arguments);
//     return num1 + num2;
// }

// // sum7(10, 30);

// //arrow function 
// // arrow function a arguments pawa jay na
// const  sum8 = (num1,num2)=> {
//     // // console.log(arguments);
//     return num1 + num2;
// }

// sum8(10, 30);


// 3 ways to write arrow function 
// empty parenthesis
const test = () => console.log('hello empty');
// test();

// without parenthesis
const square = x => x * x;

// console.log(square(10))

// multiple parameter
const sum9 = (num1, num2) => num1 + num2;


document.getElementById('title').addEventListener("click", 
    function (){// without function name, function called anonymous
        console.log("hello")
    }
) 

document.getElementById('title').addEventListener('click', 
    // arrow function 
    (event)=> {
    console.log(event)
})

document.getElementById('title').addEventListener('click', 
    // arrow function 
    ()=> {
    console.log("hello")
    }
)
