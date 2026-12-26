const readline = require('readline')
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

let totalPrice = 0;

function getPrice(X) {
    if(X>= 5) {
        console.log("Total price is: " , totalPrice) 
    } else {
        rl.question("Enter the price of car " + (X+1) + ": ", function(price) {
            totalPrice = totalPrice + Number(price)
            X =X+1;
            getPrice(X)
        });
    }
}
getPrice(0);
