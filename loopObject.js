const person3 = {
    name : "Redoy",
    age : 23,
    country: "France"
}
console.log(person3["name"]);
for(let key in person3){
    // console.log(`key : ${key} value: ${person3[key]}`);
}


// Object.entries(person) object ke array kore fele
for(let key of Object.entries(person3)){
    // console.log(key)
}

// destructuring
for(let [key,value] of Object.entries(person3)){
    console.log(`key: ${key} value: ${value}`)
}