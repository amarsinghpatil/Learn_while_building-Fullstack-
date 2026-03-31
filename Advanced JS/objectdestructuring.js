
// without destructuring
const person = {
    name: "John",
    age: 30,
    city: "New York"
};

const name = person.name;
const age = person.age;
const city = person.city;

console.log("without destructuring");
console.log("Name:", name);
console.log("Age:", age);
console.log("City:", city);

// with destructuring
const { name: nameDestructuring, age: ageDestructuring, city: cityDestructuring } = person;

console.log("with destructuring");
console.log("Name:", nameDestructuring);
console.log("Age:", ageDestructuring);
console.log("City:", cityDestructuring);