const readline = require("readline");
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});
const cars = [["Small Car", 45], ["Sedan", 60], ["SUV", 85], ["Luxury Car", 120], ["Van", 100]];
const servicePrices= [["GPS Navigation", 10], ["Child Seat", 8], ["Insurance", 15]];
async function main() {const quantities = [];
for (let i = 0; i < cars.length; i++) {
    const q = await rl.question(`Enter the quantity for ${cars[i][0]}: `);
    quantities.push(parseInt(q) || 0);
  }
const days = parseInt(await rl.question("Enter the number of days for rental: "));
let serviceTotal = 0;
  for (let i = 0; i < servicePrices.length; i++) {
    const choice = parseInt(
      await rl.question(`Do you want ${servicePrices[i][0]}? (1=Yes, 0=No): `)
    );
    if (choice === 1) {
      serviceTotal += servicePrices[i][1];
    }
