// const countryName = "bangladesh"
// countryName = "BD";

// let age = 23; 
// age = 11;
// console.log(age)


const friends = ["Rock", "Cena"];
// friends = [] // this is reassign so it will give an error. we can not use assign(=) in const variable
friends.push("Cody");
// console.log(friends);
for( let i = 0; i < friends.length; i++){
    console.log()
    const element = friends[i];
    // console.log(element);
}


const person = {
    name : "redoy"
}

person.name = "Antu"; // we can change const variable's properties value
// console.log(person) 