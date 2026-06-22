const prompt = require("prompt-sync")({sigint : true})

console.log(``)
for (let i = 5; i >= 1; i--) {
  let bintang = "";
  for (let j = 1; j <= i; j++) {
    bintang += "*";
  }
  console.log(bintang);
}