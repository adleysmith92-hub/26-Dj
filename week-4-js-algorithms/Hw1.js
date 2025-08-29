function squareNumbers(numbers) {
  return numbers.map(num => num * num);
}

// Usage examples:
console.log(squareNumbers([1, 2, 3, 4, 5]));      // [1, 4, 9, 16, 25]
console.log(squareNumbers([10, 20, 30, 40, 50])); // [100, 400, 900, 1600, 2500]
