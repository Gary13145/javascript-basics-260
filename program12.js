const readline = require("node readline");
const rl =readline.createInterface({
  input: process.stdin,
  output: process.stdout
}); 
rl.question("Enter a wholenumber: ", (answer) => {
  console.log(Number(answer));
  rl.close();
});