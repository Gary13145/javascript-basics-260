const readline=require('readline');//create an interface for reading input from the command line
const rl=readline.createInterface({
    input:process.stdin,
    output:process.stdout
});
rl.question('Price of first item? ',(first)=>{
    rl.question('Price of second item? ',(second)=>{
        
const total=Number(first)+Number(second)
console.log(`Total price is ${total}`);
rl.close();
    });     })
