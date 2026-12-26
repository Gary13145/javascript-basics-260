const readline = require('readline');// Create a readline interface for user input
const rl = readline.createInterface({input: process.stdin, output: process.stdout,
})  
const cars = [ ["Small Car", 45],["Sedan", 60],["SUV", 85],["Luxury Car", 120],["Van", 100],];
const servicePrices = [["GPS Navigation", 10],["Child Seat", 8],["Insurance", 15],];
for (let i = 0; i < cars.length; i++) {
const question = `Enter the quantity for ${cars[i][0]}: `;
quantity = await rl.question(question);
let quantities = [];
quantities.push(Number(quantity) || 0);
}
let days = Number(await rl.question("Enter the number of days for rental: ")) || 0;
let serviceTotal = 0;
for (let i = 0; i < servicePrices.length; i++) {
const chioce=(await rl.question(`Do you want ${servicePrices[i][0]}? (1=Yes, 0=No): `));}
if (chioce === 1) {
serviceTotal += servicePrices[i][1];
}
cars.forEach(([carName, carPrice], i) => {
carTotal += carPrice * quantities[i] * days;
})
total = carTotal + serviceTotal;
console.log(`\nRental total: $${total.toFixed(2)}`);
const pay = Number(await rl.question("Enter your payment amount: ")) || 0;
if (pay < total) {
console.log(`Insufficient payment. You still need $${(total - pay).toFixed(2)}.`);
}
else {
console.log(`Payment accepted. Your change is $${(pay - total).toFixed(2)}.`);
}
rl.close();