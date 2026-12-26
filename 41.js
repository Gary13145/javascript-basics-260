
const readline = require("readline");
const rl = readline.createInterface({
 input: process.stdin,
 output: process.stdout
});
let studednts = [];
rl.question("Enter the number of students: ", function (num) {
  let count = 0;
  function askname() {
    if (count >= parseInt(num)) {
      rl.close();
      return;
    }
    rl.question("Enter the name of student: ", function (name) {
      studednts.push(name);
      count++;
      askname();
    });
  }
  0
