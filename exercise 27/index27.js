

function fetchingmyfruits(){
    return new Promise((resolve , reject)=>{
        setTimeout(()=>{
           const success=false;
           if(success){
            resolve("banana,apple,cherry")
           }else{
            reject("failed fruits")
           }
        },3000)
    })
}
fetchingmyfruits()
 .then((data)=>console.log(data))
 .catch((err)=>console.log(err))