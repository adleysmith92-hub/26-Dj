

function findLargestNumber(arr) {
  if (arr.length === 0) return null; 

  let largest = arr[0]; 

  for (let i = 1; i < arr.length; i++) {
    if (arr[i] > largest) {
      largest = arr[i]; 
    }
  }

  return largest;
}

// Usage examples:
console.log(findLargestNumber([1, 2, 3, 4, 5]));     // 5
console.log(findLargestNumber([10, 20, 30, 40, 50])); // 50
console.log(findLargestNumber([-1, -2, -3, -4, -5])); // -1
