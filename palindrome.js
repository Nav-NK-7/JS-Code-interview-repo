function isPalindrome(str) {
  function reversedStr(s) {
    let reversed = "";
    for (let i = str.length - 1; i >= 0; i--) {
      reversed += str[i];
    }
    return reversed;
  }
  const cleanedStr = str.toLowerCase();
  return cleanedStr === reversedStr(cleanedStr);
}

console.log(isPalindrome("madam"));
