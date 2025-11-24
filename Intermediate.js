//Task1
let base = Number(prompt("Enter number: "))
let height = Number(prompt("Enter the number: "))
let area = 0.5*base*height
console.log(area)
//Task2
let number = Number(prompt("Enter number: "))
if(number%2==0){
    console.log("Even")
}else{
    console.log("Odd")
}
//Task3
let phone_number = Number(prompt("Enter the phone_number: "))
if(phone_number==("+254")){
    console.log("Valid phone_number")
}else{
    console.log("Invalid phone_number")
}
//Task4
let email = prompt("Enter email: ")
if(email.includes("@")){
    console.log("Valid Email Address")

}else{
    console.log("Invalid Email Address Please Enter a Valid Email Address")
}
//Task5
let num1 = Number(prompt("Enter number: "))
let num2 = Number(prompt("Enter number: "))
let num3 = Number(prompt("Enter number: "))
if(num1>num2){
    console.log("num1_Largest")
}else if(num2>num1){
    console.log("num2_Largest")
}else if(num3>num2&&num1){
    console.log("num3_Largest")
}else{
    console.log("Invalid entry")
}
//Task6
//let password = prompt("Enter the password: ")
//let correct_password = "admin@123"
//let attempts = 0
//while (attempts<4){
    //if (password==correct_password){
       // console.log("Access is Granted")
   // } else if(password==4){
        //console.log("Access Denied")
   // }else{
   //     console.log("Account is Blocked")
   // }
//}
//Task 7
let marks = Number(prompt("Enter marks(0-100): "))
if(marks>=79){
    console.log("Grade A")
}else if(marks>=60==79){
    console.log("Grade B")
}else if(marks>=49==59){
    console.log("Grade C")
}else if(marks>=40==49){
    console.log("Grade D")
}else if(marks<40){
    console.log("Grade E")
}else{
    console.log("Never Attempted the exam or The exam was cancelled")
}


