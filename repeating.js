function repeatStr (n, s) {
  let word=''
  for(i=0;i<n;i++){
    word+=s
  }
  return word;
}
console.log(repeatStr(5,'MAMA'))