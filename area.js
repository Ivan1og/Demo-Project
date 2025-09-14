
/*let area= radius =>{
    return 3.14*radius**2;

};
console.log(area(5));*?
*/
const bill=(products,tax)=>{
    let total=0;
    for(i=0;i<products.length;i++){
        total+=products[i]+products[i]*tax;
    }
    return total;

};
console.log(bill([10,15,30],0.25));