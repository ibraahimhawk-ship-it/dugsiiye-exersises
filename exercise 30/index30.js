
function operate(a,b,callback){
    return callback(a,b)
}
function add(a,b){
    return(a+b);
}
function sub(a,b){
    return(a-b);
}
function multibly(a,b){
    return(a*b);
}
function devide(a,b){
    return(a/b);
}
function modd(a,b){
    return(a%b);
}
console.log("addition",operate(5,3,add));
console.log("subtractio",operate(5,3,sub));
console.log("multiblicatio",operate(5,3,multibly));
console.log("devision",operate(5,3,devide));
console.log("modula",operate(5,3,modd));