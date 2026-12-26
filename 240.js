const readline = require('readline');
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});
// 车辆类型和单价
const cars = [
    ["Small Car", 45],
    ["Sedan", 60],
    ["SUV", 85],
    ["Luxury Car", 120],
    ["Van", 100]
];
// 附加服务
const servicePrices = [
    ["GPS Navigation", 10],
    ["Child Seat", 8],
    ["Insurance", 15]
];
async function main() {
    // 输入各车型数量
    var quantities = [];
    let i = 0;
    while (i < cars.length) {
        const q = await rl.question(`Enter the quantity for ${cars[i][0]}: `);
        const num = Number(q);
        if (isNaN(num) || num < 0 || String(q).trim() === "") {
            console.log("Invalid input, please enter 0 or more.");
            continue;
        }
        quantities.push(num);
        i++;
    }
    // 输入租车天数
    let days = 0;
    while (days <= 0) {
        const d = await rl.question("Enter the number of days for rental: ");
        const num = Number(d);
        if (isNaN(num) || num <= 0 || String(d).trim() === "") {
            console.log("Rental days must be at least 1.");
            continue;
        }
        days = num;
    }
    // 计算车辆租金
    let carTotal = 0;
    i = 0;
    while (i < cars.length) {
        carTotal += cars[i][1] * quantities[i] * days;
        i++
    }
    // 附加服务
    let serviceTotal = 0;
    i = 0;
    while (i < servicePrices.length) {
        const choice = await rl.question(`Do you want ${servicePrices[i][0]}? (1=Yes, 0=No): `);
        if (choice == "1") {
            serviceTotal += servicePrices[i][1];
        } else if (choice != "0") {
            console.log("Please enter 1 for Yes or 0 for No.");
            continue;
        }
        i++;
    }
    // 总费用
    let total = carTotal + serviceTotal;
    console.log(`\nRental total: $${total.toFixed(2)}`);
    // 检查付款是否足够
    let pay = 0;
    while (pay < total) {
        const p = await rl.question("Enter your payment amount: ");
        const num = Number(p);
        if (isNaN(num) || num <= 0 || String(p).trim() === "") {
            console.log("Please enter a valid payment amount");
            continue;
        }
        if (num < total) {
            console.log(`Insufficient payment. You still owe $${(total - num).toFixed(2)}.`);
        }
        pay = num;
    }
    let change = pay - total;
    console.log(`\nPayment successful. Change: $${change.toFixed(2)}`);
    console.log("Thank you for renting with CityDrive!");
    rl.close();
}
main();