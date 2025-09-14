function positiveSum(arr) {
  let positive=[];
  let total=0;
  for(i=0;i<arr.length;i++){
    if(arr[i]>=0){
      positive.push(arr[i]);
      total+=arr[i]
      
    }
  }
  return total;
}
console.log( positiveSum([1,5,6,-9,-7]));