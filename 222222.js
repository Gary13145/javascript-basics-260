const readline = require('readline/promises')

// Create the readline interface so the program can read what
// the customer types in the terminal and print prompts back out.
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

// This array stores every car type and its price per day.
// Each item is [name, daily price] so the loops can read cars[i][1].
const cars = [
    ["Small Car", 45],
    ["Sedan", 60],
    ["SUV", 85],
    ["Luxury Car", 120],
    ["Van", 100]
]

// This array stores the optional add-on services and their prices.
// Each item is [service name, price] and is used in the service loop below.
const servicePrices = [
    ["GPS Navigation", 10],
    ["Child Seat", 8],
    ["Insurance", 15]
]

// The main function is declared "async" so it can use "await"
// and pause for each customer answer before continuing to the next line.
async function main() {

    // quan[] will hold the quantity the customer wants for each car.
    // It is declared OUTSIDE the loop so values are not wiped on each pass.
    let quan = []

    // Loop once for every car type and ask the customer how many they want.
    for (let i = 0; i < cars.length; i++) {
        // Ask for the quantity of this specific car. "await" waits for the reply.
        let q = await rl.question("how many " + cars[i][0] + "? ")
        // Convert the text reply into a number. If the input is empty or invalid,
        // Number() returns NaN, so "|| 0" safely turns that into 0.
        quan.push(Number(q) || 0)
    }

    // Ask the customer how many days they want to rent for.
    // Again we convert to a number and fall back to 0 for bad input.
    let days = Number(await rl.question("how many days? ")) || 0

    // serviceTotal starts at 0 and will accumulate the extra service costs.
    let serviceTotal = 0

    // Loop through every optional service and ask yes(1) or no(0) for each one.
    for (let i = 0; i < servicePrices.length; i++) {
        // Ask whether the customer wants this service.
        let c = await rl.question("want " + servicePrices[i][0] + "? 1 yes 0 no: ")
        // If the answer converts to the number 1, add this service's price.
        // servicePrices[i][1] is the price part of the [name, price] pair.
        if (Number(c) === 1) {
            serviceTotal = serviceTotal + servicePrices[i][1]
        }
    }

    // carTotal starts at 0 and will hold the cost of all the cars rented.
    let carTotal = 0

    // Loop through each car once more to work out its cost:
    // daily price * quantity of that car * number of days.
    for (let i = 0; i < cars.length; i++) {
        carTotal += cars[i][1] * quan[i] * days
    }

    // Work out the subtotal before any discount is applied
    // by adding the car cost and the service cost together.
    let subtotal = carTotal + serviceTotal

    // DISCOUNT RULE: if the subtotal is 300 or more, give a 10% discount.
    // Otherwise there is no discount. A variable is used so the receipt
    // can show the discount amount clearly.
    let discount = 0
    if (subtotal >= 300) {
        discount = subtotal * 0.10
    }

    // The final amount the customer must pay after the discount is removed.
    let total = subtotal - discount

    // ---------------- RECEIPT ----------------
    // Print a clear, detailed receipt showing every charge and result.
    console.log("")
    console.log("====== CityDrive Receipt ======")
    // Show the cost of the cars on their own line.
    console.log("Car rental cost:  $" + carTotal.toFixed(2))
    // Show the cost of the extra services on their own line.
    console.log("Service cost:     $" + serviceTotal.toFixed(2))
    // Show the subtotal before the discount.
    console.log("Subtotal:         $" + subtotal.toFixed(2))
    // Show the discount amount (or 0.00 if not eligible).
    console.log("Discount:         $" + discount.toFixed(2))
    // Show the final total the customer must pay.
    console.log("Total payable:    $" + total.toFixed(2))
    console.log("===============================")

    // Ask how much the customer wants to pay.
    // Number() converts the reply and "|| 0" protects against bad input.
    let pay = Number(await rl.question("pay how much? ")) || 0

    // VALIDATION LOOP: keep asking for payment until the amount is enough.
    // "while" keeps repeating as long as the payment is below the total.
    while (pay < total) {
        // Tell the customer exactly how much is still missing.
        console.log("not enough money, still need $" + (total - pay).toFixed(2))
        // Ask them to enter a new, larger amount.
        pay = Number(await rl.question("pay how much? ")) || 0
    }

    // Once payment is enough, calculate and print the change owed.
    console.log("ok, change is $" + (pay - total).toFixed(2))

    // Close the readline interface so the program exits cleanly.
    rl.close()
}

// Start the program by calling the main function.
main()