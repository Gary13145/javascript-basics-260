// Sum the even numbers from 1 to n
function sumEvens(n) {
let sum = 0; // sequence
for (let i = 1; i <= n; i++) { // repetition
if (i % 3=== 0) { // decision
sum = sum + i;
}
}
return sum;
}
console.log(sumEvens(6)); 
