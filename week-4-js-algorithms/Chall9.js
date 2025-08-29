
function findLongestWord(sentence) {
  if (!sentence) return 0; 

  let words = sentence.split(" ");
  let longest = 0;

  for (let word of words) {
    if (word.length > longest) {
      longest = word.length;
    }
  }

  return longest;
}

// Usage examples:
console.log(findLongestWord('The quick brown fox')); // 5 ("quick")
console.log(findLongestWord('Hello world'));         // 5 ("Hello" or "world")
console.log(findLongestWord(''));                    // 0
console.log(findLongestWord('OneWord'));             // 7
