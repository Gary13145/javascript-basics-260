const readline=require('readline');//create an interface for reading input from the command line
const rl=readline.createInterface({
    input:process.stdin,
    output:process.stdout
});
function askName(){
    rl.question('How old are you? ', (answer) => {
       const age = Number(answer);
       if(answer.trimEnd() === '' || isNaN(age)){
           console.log('You have entered an invalid age.Please try again.');
           askAge();
       }
         else if(age>=13){ console.log('You can enter the movie night.'); rl.close(); } else { console.log('You are not allowed to enter the movie night.'); rl.close(); } }); } askAge();
