const prompt = require("prompt-sync")({sigint : true})

console.log(``)

for (let i = 1; i <= 5; i++) {
  let hasil = "";
  for (let j = 1; j <= i; j++) {
    hasil += "*";
  }
  console.log(hasil);
}