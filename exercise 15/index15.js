
const peoples=[
    {name: "alice", age:24, city:"muqdisho"},
    {name: "bob", age:43, city:"afgooye"},
    {name:"dj", age:17, city:"deyniile"}
]
// for(const people of peoples){
//     console.log(people)
// }
for(const key in peoples){
    console.log(peoples[key])
}