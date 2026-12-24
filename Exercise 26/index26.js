
// function fetchingmyfruitssync(){
//     alert("fetchingmyfruits");
//     return "banana","apple","cherry";
// }
// console.log("startfetchingmyfruits...")
// const myfruits=fetchingmyfruitssync();
// console.log("myfruits");

function myfruits(callback){
    setTimeout(()=>{
        const fruits="banana,apple,cherry"
        callback(fruits)
    },3000)
}

myfruits(function(fruits){
    console.log(fruits)
})

