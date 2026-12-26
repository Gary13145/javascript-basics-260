const readline=require('readline');
const rl=readline.createInterface({
    input:process.stdin,
    output:process.stdout
});
rl.question('How old are you? ',function(age){
    if(age>=13){
        console.log('You can enter the movie night.');
    } else {
        console.log('You are not allowed to enter the movie night.');
    }
    rl.close();
});
 