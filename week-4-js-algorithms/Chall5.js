
function sumNumbers(arr) {
  return arr.reduce((total, num) => total + num, 0);
}


// Usage examples (testing)

console.log("\nChallenge 5:");
console.log(sumNumbers([1, 2, 3, 4, 5]));        // 15
console.log(sumNumbers([10, 20, 30, 40, 50]));  // 150
console.log(sumNumbers([-1, -2, -3, -4, -5]));  // -15
