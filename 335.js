const readline = require('readline/promises')

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})


const cars = [
    ["Small Car", 45],
    ["Sedan", 60],
    ["SUV", 85],
    ["Luxury Car", 120],
    ["Van", 100]
]


const servicePrices = [
    ["GPS Navigation", 10],
    ["Child Seat", 8],
    ["Insurance", 15]
]

async function main() {

   
   
    for (let i = 0; i < cars.length; i++) {
        let quan = []
        let q = await rl.question("how many " + cars[i][0] + "? ")
        quan.push(Number(q) || 0)
    }

    
    let days = Number(await rl.question("how many days? ")) || 0

    let serviceTotal = 0
    for (let i = 0; i < servicePrices.length; i++) {
        let c = await rl.question("want " + servicePrices[i][0] + "? 1 yes 0 no: ")
        if (Number(c) === 1) {
            serviceTotal = serviceTotal + servicePrices[i][1]
        }
    }

    
    carTotal = 0
    for (let i = 0; i < cars.length; i++) {
        carTotal += cars[i][1] * quan[i] * days
    }

    let subtotal = carTotal + serviceTotal

    
    let discount = 0
    if (subtotal >= 300) {
        discount = subtotal * 0.10
    }
    let total = subtotal

    
    console.log("")
    console.log("====== CityDrive Receipt ======")
    console.log("Car rental cost:  $" + carTotal.toFixed(2))
    console.log("Service cost:     $" + serviceTotal.toFixed(2))
    console.log("Subtotal:         $" + subtotal.toFixed(2))
    console.log("Discount:         $" + discount.toFixed(2))
    
    console.log("Total payable:    $" + total)
    console.log("===============================")

    let pay = Number(await rl.question("pay how much? ")) || 0

    
    if (pay < total) {
        console.log("not enough money, still need $" + (total - pay).toFixed(2))
        pay = Number(await rl.question("pay how much? ")) || 0
    }

    console.log("ok, change is $" + (pay - total).toFixed(2))

    rl.close()
}

main()