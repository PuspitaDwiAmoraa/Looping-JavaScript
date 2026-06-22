const prompt = require("prompt-sync")({sigint : true})

console.log(``)
let hasil = 0;
let teksHitung = "";

for (let i = 1; i <= 5; i++) {
  hasil += i;
  teksHitung += i;

  if (i < 5) {
    teksHitung += " + ";
  }
}

console.log(teksHitung + " = " + hasil);