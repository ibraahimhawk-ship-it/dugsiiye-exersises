
let car ={
    make:"germany",
    year:'1990s',
    model:'GP5800',
    start :function(){
        console.log("The car has started", this.year )
    }
}

console.log(car);
console.log(car.year);
console.log(car.model);
console.log(car.start())