const readline = require('readline');
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});  // Create a readline interface for user input


const cars = [
    ["Small Car", 45],
    ["Sedan", 60],
    ["SUV", 85],
    ["Luxury Car", 120],
    ["Van", 100]
]; // Define the additional services and their prices


const servicePrices = [
    ["GPS Navigation", 10],
    ["Child Seat", 8],
    ["Insurance", 15]
];  // Main function to run the car rental program

async function main() {

    const quantities = [];
    for (let i = 0; i < cars.length; i++) {
        const q = await rl.question(`Enter the quantity for ${cars[i][0]}: `);
        quantities.push(Number(q) || 0);
    }
  // Prompt the user for the number of rental days
    
    const days = Number(await rl.question("Enter the number of days for rental: ")) || 0;  // Calculate the total cost for selected cars

    
    let carTotal = 0;
    for (let i = 0; i < cars.length; i++) {
        carTotal += cars[i][1] * quantities[i] * days; 
    }   // Calculate the total cost for selected cars based on quantity and rental days

    // Calculate the total cost for additional services
    let serviceTotal = 0;
    for (let i = 0; i < servicePrices.length; i++) {
        const choice = parseInt(await rl.question(`Do you want ${servicePrices[i][0]}? (1=Yes, 0=No): `));
        if (choice === 1) {
            serviceTotal += servicePrices[i][1];
        }
    }  // Calculate the overall total cost by adding the car total and service total

    
    let total = carTotal + serviceTotal;
    console.log(`\nRental total: $${total.toFixed(2)}`);
// Prompt the user for payment and check if it's sufficient
    
    let pay = Number(await rl.question("Enter your payment amount: ")) || 0;
    while (pay < total) {
        console.log(`Insufficient payment. You still owe $${(total - pay).toFixed(2)}.`);
        pay = Number(await rl.question("Enter your payment amount: ")) || 0;
    }  // If the payment is sufficient, display the change to be returned

    const change = pay - total;
    console.log(`\nPayment successful. Change: $${change.toFixed(2)}`);
    rl.close();
}
        // Call the main function to start the program
main();