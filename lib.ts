export const isPalindrome = (str: string) => {
  return str.toLowerCase() === str.toLowerCase().split('').reverse().join('');
}