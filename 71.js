const readine=require('readline');//create an interface for reading input from the command line
const rl=readine.createInterface({
    input:process.stdin,
    output:process.stdout //crreate an array to store the names of students //create a function to ask for the names of students
});
let count=0;//create a function to ask for the names of students
let studentNames=[];//create an array to store the names of students
function askName(){
    if (count>=10){//ask for the names of students until we have 10 names
        rl.close();//close the interface for reading input from the command line
        return;//return from the function
    }
    rl.question("Enter the name of student: ",function(name){
        console.log(`Welcome ${name}`);//display a welcome message for the student
        console.log(`We are happy you are here.`);
        studentNames.push(name);//add the student's name to the array
        count++;//call the function again to ask for the next name
        askName();//call the function again to ask for the next name
    });
}
askName();