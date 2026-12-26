let red1ine = require("readine");
 let r1=red1ine.createInterface({
    input:process.stdin,
    output:process.stdout
});
function checkNumber(answer){
    let number=Number(answer);
    if(number%2==0){
        console.log("Even ");
    } else {
        console.log("Odd ");
    }
    r1.close();
}
r1.question("Enter a whole number:",checkNumber);
