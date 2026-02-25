const isPalindrome = (str: string) => {
  return str.toLowerCase() === str.toLowerCase().split('').reverse().join('');
}


const getLongestPalindrome1 = (str: string) => {
  str = str.toLowerCase();
  let longestPalindrome = '';

  for (let i = 0; i < str.length; i++) {
    const s = str[i]; // starting char

    for (let j = i + 1; j < str.length + 1; j++) {
      const e = str[j - 1]; // ending char
      const wordLength = j - i;

      if (wordLength > longestPalindrome.length) {
        if (s === e) {
          const currWord = str.substring(i, j);
          if (isPalindrome(currWord)) {
            longestPalindrome = currWord
          }
        }
      }

    }
  }

  return longestPalindrome;
}


// Using pattern similar to "if condition doesn't meet, throw error/don't proceed to next step" pattern
const getLongestPalindrome2 = (str: string) => {
  str = str.toLowerCase();

  let longestPalindrome = '';

  for (let i = 0; i < str.length; i++) {
    const s = str[i]; // starting char

    for (let j = str.length; j > i; j--) { // Start from the last char
      const e = str[j - 1]; // ending char

      const wordLength = j - i;
      if (wordLength <= longestPalindrome.length) continue;

      if (s !== e) continue;
      
      const currWord = str.substring(i, j);      
      if(!isPalindrome(currWord)) continue;
      
      longestPalindrome = currWord;
      break; // if the code reaches here it is guaranteed that
      // it always gets the the longest palindrome first
      // among the palindromes which are started with the starting char (s/str[i]).
      // Because we check from the behind/last char first.
    }
  }
  
  return longestPalindrome;
}

const palindromeText = `The racecar zoomed past at noon, but the madam in the kayak simply said, "Wow, what a level road."`;
console.log(getLongestPalindrome1(palindromeText));
console.log(getLongestPalindrome2(palindromeText));
