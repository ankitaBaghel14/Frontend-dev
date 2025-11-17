let expenses = [5000, 1200, 8000, 1500, 2000];

let total = expenses.reduce((a, b) => a + b, 0);
let average = total / expenses.length;

let finalAmount = total + total * 0.10;

console.log(total.toFixed(2));
console.log(average.toFixed(2));
console.log(finalAmount.toFixed(2));
