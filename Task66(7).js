//q7
let student_score = Number(prompt("Enter a score: "))
let Attendance = Number(prompt("Enter Attendance: "))
if(student_score>90 && Attendance>80){
    console.log("Excellent Student")
}else if (student_score<90 && Attendance>80){

    console.log("Poor performance, Good Attendance")
}else if (student_score<90 && Attendance<80){
   console.log ("Poor score, Poor attendance needs improvement")
}

    
