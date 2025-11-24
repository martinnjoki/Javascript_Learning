my_object = [23, "jane", 560, ["Lesson", "Maths", {"Currency": "Kes"}, 987, 76, "John"]]
console.log(my_object[3][2].Currency)
console.log(my_object[2])
console.log(my_object[3][1])
//Currency
let bugdet = {
    "currency":"KSH",
    "Amount":"90",
}
console.log(bugdet.currency)
console.log(bugdet.Amount)
//reversing
let number = [987, 789]
number.reverse()
console.log(number)
//changing object
let object = {
    "name":"John",
    "Age":"45",
    "Resident":"Kiamutugu"
}
object.name="Jane"
console.log(object.name)
//spread operators
let num1 = [1,2,3,4,5]
let num2 = [...num1]
console.log(num2)
//merging array
let i = ["python", "javascript", "php"]
let h = ["html", "css"]
let g = [...i,...h,"bootstrap", "react", "java"]
console.log(g)
//
let city = {
    "name":"Nairobi",
    "code": 47,
    "sub-counties":{
        "sub1":"Dagoretti",
        "sub2":"Westlands",
        "sub3":"Embakasi",
        "sub-3":{
            "towns":["Parklands","Kilimani"]
        }
    }
}
console.log(city["sub-county"]?.["sub-3"]["towns"][1])
