let value = [1,2,3, "four", "Five",false,[true,"six", "seven"], 8,9, 10 ]
console.log(value)
console.log(typeof(value))
console.log(Array.isArray(value))
console.log(value[6])
//names
let names = ["martin", "joyce","luke", "fridah"]
names[3] =  "mbungu"
console.log(names)
//number of values
let no_of_names = names.length
console.log(no_of_names)
//adding values at the end
names.push("gerald","hillary")
console.log(names)
//adding items at the beginning
names.unshift("Gideon", "Zachaeus")
console.log(names)
//removing first item
names.shift()
console.log(names)
//removing last item
names.pop()
console.log(names)