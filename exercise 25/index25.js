// spread operator
const nums=[1,2,3,]
const allNums=[...nums,4,5,6]
console.log(allNums);

// rest operator

function multiply(...numbers){
    return numbers.reduce((total,numbers)=> total * numbers);
}
console.log(multiply(6,7,8,))