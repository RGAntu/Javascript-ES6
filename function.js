 // Without default parameter 
 
 function sum(num1, num2){
   const result = num1 + num2;
    console.log(result);
 }

//  sum(34);

//  console.log(sum.length) // sum.length calculates the sum parameters 


// With default parameter for addition
 
function sum1(num1=0, num2=0){
   const result = num1 + num2;
    console.log(result);
 }

//  sum1(34);


// With default parameter with multiplication
 
function sum2(num3=1, num4=2){
   const result = num3 * num4;
    console.log(result);
 }

//  sum2(34);