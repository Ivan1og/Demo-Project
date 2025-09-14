function squareDigits(num){
  let name=num.toString().split('').map(Number);
   let result = [];
  for (i=0;i<name.length;i++){
    let square = name[i]**2;
   
    result.push(square);
    
  }
  return Number(result.join(''));
}
console.log(squareDigits(89));