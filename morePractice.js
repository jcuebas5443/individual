let people =["greg", "mary","devon","james"]

//1

for(const peoples of people){
console.log(peoples)
}

//2

people.splice(0,1)
console.log(people)

//3

people.splice(2,1)
console.log(people)

//4

people.push("matt")
console.log(people)

//5

people.push("joshua")
console.log(people)

//7

people.slice(0,2)
let cut = people.splice(0,2)
console.log(people)

//8

let index =people.indexOf("mary",0)
console.log(index)

//9
let index2 = people.indexOf("foo",0)
console.log(index2)

//10

let people2=["greg","marry","devon","james"]

people2.slice(4,1)
people2.splice(2, 0, "elizabeth","artie")
console.log(people2)

//11
withBob = people2.concat("bob")
console.log(withBob)




