const cena = {
    name : "cena",
    age  : 47,
    frinds: ["Randy", "Rock"],
    status: "not found"
}
const cenaStatus = cena.status;
const cenaName = cena.name;
const cenaAge = cena.age;
const cenaFrind = cena.frinds;
// console.log(cena)


// Destructuring 
const {name, age, status, frinds} = cena;
// console.log(age)


const person1 = ["cena",{name:"antu"}, "rock", "Roman"];
const [villan, obj] = person1;
// console.log(obj)




const [superCena, willVillan, finalBoss, trivalChef] = person1;
// console.log(trivalChef);