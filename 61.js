const readine=require('readline');
const rl=readine.createInterface({
    input:process.stdin,
    output:process.stdout
});
let students=[];//put the names of students in this array
rl.question("Enter the number of students1: ",function(name){
    students.push(name);
    function askNextStudent(count){
        if(count<=10){
            rl.question("Enter the name of student: ",function(name){
                students.push(name);
                askNextStudent(count+1);
            });
        
        
            rl.close();
        for(let i=0;i<students.length;i++){
            console.log(`Welcome ${students[i]}`);
            console.log(`We are happy you are here ${students[i]}`); 
        }
    rl.close();
        }   }
        askNextStudent(2); });