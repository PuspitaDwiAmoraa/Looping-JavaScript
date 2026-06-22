const prompt = require("prompt-sync")({sigint : true})

console.log(``)
let total = 0;

for (let i = 1; i <= 5; i++) {
  console.log(i);
  total += i;
}

console.log("---- +");
console.log(total);