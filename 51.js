const readine=require('readline');//const makes a value that will not change. require loads a ready-made tool called readline.

const rl=readine.createInterface({
    input:process.stdin,
    output:process.stdout
});
let students=[];//put the names of students in this array
rl.question("Enter the number of students1: ",function(name){ //ask student's name
    students.push(name);
    function askNextStudent(count){ //create a function to ask for the name of students
        if(count<=10){
            rl.question("Enter the name of student: ",function(name){//Asks a question. The student’s answer is saved in name. 
                students.push(name);
                askNextStudent(count+1);
            });
        }
        else{
            rl.close();
        for(let i=0;i<students.length;i++){
            console.log(`Welcome ${students[i]}`);//Prints text. ${name} puts the student’s answer inside the message.

            console.log(`We are happy you are here ${students[i]}`); 
        }
    rl.close();//Tells the program that there are no more questions.

        }   }
        askNextStudent(2); });