function firstNonRepeat(str) {
  let freqMap = {};
  for (const char of str) {
    if (freqMap[char]) {
      freqMap[char] += 1;
    } else {
      freqMap[char] = 1;
    }
  }
  for (const char of str) {
    if (freqMap[char] == 1) {
      return char;
    }
  }
  return null;
}
console.log(firstNonRepeat("swiss"));
