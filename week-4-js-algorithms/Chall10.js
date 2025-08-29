
function palindrome(str) {
  
  let cleaned = str.toLowerCase().replace(/[^a-z0-9]/g, "");
  let reversed = cleaned.split("").reverse().join("");
  return cleaned === reversed;
}

// Usage examples:
console.log(palindrome('racecar')); // true
console.log(palindrome('hello'));   // false
console.log(palindrome('a'));       // true
console.log(palindrome('madam'));   // true
console.log(palindrome('A man, a plan, a canal: Panama')); // true
