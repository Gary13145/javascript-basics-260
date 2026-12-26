const readline = require('readline/promises');
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});


const cars = [
    ["Small Car", 45],
    ["Sedan", 60],
    ["SUV", 85],
    ["Luxury Car", 120],
    ["Van", 100]
];


const servicePrices = [
    ["GPS Navigation", 10],
    ["Child Seat", 8],
    ["Insurance", 15]
];

async function main() {
    
    let quantities = [];
    for (let i = 0; i < cars.length; i++) {
        const q = await rl.question("Enter quantity for " + cars[i][0] + ": ");
        quantities.push(Number(q) || 0);
    }

    
    const days = Number(await rl.question("Enter number of days: ")) || 0;

    
    let serviceTotal = 0;
    for (let i = 0; i < servicePrices.length; i++) {
        const choice = parseInt(await rl.question("Do you want " + servicePrices[i][0] + "? (1=Yes, 0=No): "));
        if (choice === 1) {
            serviceTotal += servicePrices[i][1];
        }
    }

    
    let carTotal = 0;
    for (let i = 0; i < cars.length; i++) {
        carTotal += cars[i][1] * quantities[i] * days;
    }

    let total = carTotal + serviceTotal;
    console.log("\nRental total: $" + total.toFixed(2));

    
    const pay = Number(await rl.question("Enter payment amount: ")) || 0;
    if (pay < total) {
        console.log("Insufficient payment. You still need $" + (total - pay).toFixed(2));
    } else {
        console.log("Payment accepted. Your change is $" + (pay - total).toFixed(2));
    }

    rl.close();
}

main();