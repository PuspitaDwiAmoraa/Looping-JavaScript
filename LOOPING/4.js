const prompt = require("prompt-sync")({sigint : true})

console.log(``)
let jumlah = 0;
let angka = "";

for (let i = 1; i <= 5; i++) {
  angka += i + " ";
  jumlah += i;
}

console.log(angka + "= " + jumlah);