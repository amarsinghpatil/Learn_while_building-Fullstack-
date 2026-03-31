const numbers = [1, 2, 3];

const first = numbers[0];
const second = numbers[1];
const third = numbers[2];

console.log("without destructuring");
console.log(first); // 1
console.log(second);// 2
console.log(third); // 3

// with destructuring
const [firstDestructuring, secondDestructuring, thirdDestructuring] = numbers;
console.log("with destructuring");
console.log(firstDestructuring);
console.log(secondDestructuring);
console.log(thirdDestructuring);

const [a=10, b=20, c=30] = [15, 10];

console.log("\n with destructuring and default values");
console.log(a);
console.log(b);
console.log(c); 
