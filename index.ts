
const palindrome = `racecar. madam. level. deified. rotator. repaper. wow. mom. dad. noon. civic. radar. kayak. stats. refer. tenet. solos. sexes. rotor. sagas. A man a plan a canal Panama. Was it a car or a cat I saw. Never odd or even. Eva can I see bees in a cave. Mr Owl ate my metal worm. A nut for a jar of tuna. Do geese see God. No lemon no melon. Step on no pets. Live on evasions No i've no evil. Red rum sir is murder. Borrow or rob. Go hang a salami I'm a lasagna hog. racecar. madam. level. deified. rotator. repaper. wow. mom. dad. noon. civic. radar. kayak. stats. refer. tenet. solos. sexes. rotor. sagas. A man a plan a canal Panama. Was it a car or a cat I saw. Never odd or even. Eva can I see bees in a cave. Mr Owl ate my metal worm. A nut for a jar of tuna. Do geese see God. No lemon no melon. Step on no pets. Live on evasions No i've no evil. Red rum sir is murder. Borrow or rob. Go hang a salami I'm a lasagna hog. racecar. madam. level. deified. rotator. repaper. wow. mom. dad. noon. civic.`


const isPalindrome = (str: string) => {
  return str.toLowerCase() === str.toLowerCase().split('').reverse().join('');
}

const getLongestPalindrome = (str: string) => {
  str = str.toLowerCase()

  // const reversedStr = str.split('').reverse().join('');

  let myPalindrome = '';

  for (let i = 0; i < str.length; i++) {
    const stratingChar = str[i];

    for (let j = i + 1; j < str.length + 1; j++) {
      const endingChar = str[j - 1];

      if (myPalindrome.length < j - i) { // check length
        if (stratingChar === endingChar) {
          const word = str.substring(i, j);
          // console.log(`${i}, ${j}, '${myPalindrome}', '${word}'`);

          if (isPalindrome(word)) {
            if (word.length > myPalindrome.length) myPalindrome = word;
          }
        }
      }
    }
  }

  return myPalindrome;
}

console.log(isPalindrome("racecar"));
console.log(isPalindrome("racecasdasdr"));
console.log(getLongestPalindrome(palindrome));

const shortPldm = "Wow, what a level road"
console.log(shortPldm.length);
console.log(getLongestPalindrome(shortPldm));








