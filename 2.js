function sumTO(n) {
  if (n === 1) {
    return 1;        
  }
  return n + sumTO(n - 1);  
}
console.log(sumTO(15));
