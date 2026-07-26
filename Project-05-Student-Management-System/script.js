const prompt = require('prompt-sync')();
let students =["Rahul","Aman","Priya"]
let isrunning = true;

while(isrunning){
    console.log("Show Students");
    console.log("Add Students");
    console.log("Remove Last Student");
    console.log("Add Student at Begninning");
    console.log("Remove First Student");
    console.log("Search Student");
    console.log("Exit");
let choice = parseInt(prompt("Enter your choice: "));
switch(choice){
    case 1:
        console.log(students);
        break;
    case 2:
        let newStudent = prompt("Enter the name of the new student: ");
        students.push(newStudent);
        console.log("Student added successfully!");
        break;
    case 3:
        students.pop();
        console.log("Last student removed successfully!");
        break;
    case 4:
        let studentToAdd = prompt("Enter the name of the student to add: ");
        students.unshift(studentToAdd);
        console.log("Student added at the beginning successfully!");
        break;
    case 5:
        students.shift();
        console.log("First student removed successfully!");
        break;
    case 6:
        let searchStudent = prompt("Enter the name of the student to search: ");
        if(students.includes(searchStudent)){
            console.log("Student found!");
            console.log(`Index of ${searchStudent} is ${students.indexOf(searchStudent)}`);
        } else {
            console.log("Student not found!");
        }
        break;
    case 7:
        isrunning = false;
        console.log("Thankyou for using this student mangement system");
        break;
    default:
        console.log("Invalid choice!");
}
} 