const promtp = require("prompt-sync")({sigint : true})

    console.log(``)
    let total = 0;
let tampil = "";

for (let i = 2; i <= 10; i += 2) {
  total += i;
  tampil += i;
  if (i < 10) tampil += " + ";
}

console.log(tampil + " = " + total);