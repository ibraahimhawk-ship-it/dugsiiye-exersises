function fetchingmyfruits(){
    return new Promise((resolve , reject)=>{
        setTimeout(()=>{
           const success=true;
           if(success){
            resolve("banana,apple,cherry")
           }else{
            reject("failed fruits")
           }
        },3000)
    })
}


// async function getFruits() {
//     try {
//         // console.log("Fetching fruits...");
//         const fruits = await fetchingmyfruits();
//         console.log(fruits);
//     } catch (err) {
//         console.log(err);
//     }
// }

// getFruits();

async function displayfruits(){
    try{
    const fruits = await fetchingmyfruits();
    console.log(fruits);
    }catch (err){
        console.log(err)
    }
}
displayfruits();