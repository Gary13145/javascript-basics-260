const readline = require('readline');// Create a readline interface for user input
const rl = readline.createInterface({input: process.stdin, output: process.stdout,
// 
});// the code below is a simple car rental program that calculates the total cost based on the selected car type, quantity, rental days, and additional services. It prompts the user for input and provides feedback on payment.
const cars = [ ["Small Car", 45],
["Sedan", 60],
["SUV", 85],
["Luxury Car", 120],
["Van", 100],];// Define the additional services and their prices
const servicePrices = [["GPS Navigation", 10],
["Child Seat", 8],
["Insurance", 15],];// Main function to run the car rental program
async function main() {const quantities = [];// Prompt the user for the quantity of each car type
  for (let i = 0; i < cars.length; i++)
     {   
     // Prompt the user for the quantity of each car type
const q = await rl.question(`Enter the quantity for ${cars[i][0]}: `);// Convert the input to a number and push it to the quantities array
quantities.push(Number(q) );
}   
 // Prompt the user for the number of rental days
const days = Number(await rl.question("Enter the number of days for rental: ")) ;
// Calculate the total cost for additional services
let serviceTotal = 0;   // Prompt the user for each additional service and calculate the total cost
for (let i = 0; i < servicePrices.length; i++)
   {const choice = parseInt(//  
await rl.question(`Do you want ${servicePrices[i][0]}? (1=Yes, 0=No): `));// If the user chooses to add the service, add its price to the serviceTotal
if (choice === 1) 
  {// Add the service price to the total
 serviceTotal += servicePrices[i][1];
}}// Calculate the total cost for the selected cars and services
let carTotal = 0;// Loop through each car type and calculate the total cost based on quantity and rental days
cars.forEach(([carName, carPrice], i) =>
   {carTotal += carPrice * quantities[i] * days;});// Calculate the overall total cost by adding the car total and service total
    const total = carTotal + serviceTotal;// Display the total cost to the user
console.log(`\nRental total: $${total.toFixed(2)}`);// Prompt the user for payment and check if it's sufficient
const pay = Number(await rl.question("Enter your payment amount: ")) ;// Check if the payment is sufficient and provide feedback to the user
if (pay < total)
   {// If the payment is insufficient, display the remaining amount needed
console.log(`Insufficient payment. You still need $${(total - pay).toFixed(2)}.`);
} else {
  // If the payment is sufficient, display the change to be returned
console.log(`Payment accepted. Your change is $${(pay - total).toFixed(2)}.`);// Close the readline interface
 }
rl.close();// End of the main function
}
main();// Call the main function to start the program
