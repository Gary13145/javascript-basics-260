const readline = require('readline/promises')
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})
// the cars and their prices

const cars = [
    ["Small Car", 45],
    ["Sedan", 60],
    ["SUV", 85],
    ["Luxury Car", 120],
    ["Van", 100]
]

// the services and their prices
const servicePrices = [
    ["GPS Navigation", 10],
    ["Child Seat", 8],
    ["Insurance", 15]
]
// the main function
async function main() {

    var quan = []  
    for (let i = 0; i < cars.length; i++) {
        let q = await rl.question("how many " + cars[i][0] + "? ")
        quan.push(Number(q) || 0)
    }

    // the number of days
    let days = Number(await rl.question("how many days? ")) || 0

    let serviceTotal = 0
    for (let i = 0; i < servicePrices.length; i++) {
        let c = await rl.question("want " + servicePrices[i][0] + "? 1 yes 0 no: ")
        if (Number(c) == 1) {
            serviceTotal = serviceTotal + servicePrices[i][1]
        }
    }

// the total cost of the cars
    let carTotal = 0
    for (let i = 0; i < cars.length; i++) {
        carTotal += cars[i][1] * quan[i] * days
    }

    // the total cost of the rental
    let total = carTotal + serviceTotal
    console.log("")
    console.log("total is $" + total.toFixed(2))

    let pay = Number(await rl.question("pay how much? ")) || 0
    if (pay < total) {
        console.log("not enough money, still need $" + (total - pay).toFixed(2))
    } else {
        console.log("ok, change is $" + (pay - total).toFixed(2))
    }

    rl.close()
}

// run the main function
main()
