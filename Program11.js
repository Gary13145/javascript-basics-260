const readline = require("node:readline");
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});
rl.question("Enter a whole number: ", (answer) => {
 const number = Number(answer);
 if (number >50) {
console.log("Pass");
 
  } else {
 console.log("Fail");
  }
rl.close();
});
    