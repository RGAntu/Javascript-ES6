const person2 = {
    name : "antu",
    age  : 23,
    country: "BD"
}

// Object.seal(person2); // seal korar pore property add kora jay na kintu property value change kora jay

Object.freeze(person2)// freeze korle property add kora o jabe na object er property value o change kora jabe na
person2.age = 22;

person2.status = "not found";
console.log(person2);


// console.log(Object.keys(person2));
// console.log(Object.values(person2));
// console.log(Object.entries(person2));