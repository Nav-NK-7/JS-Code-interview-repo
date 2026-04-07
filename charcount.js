function charCount(str) {
  const count = {};
  for (let char of str) {
    if (count[char]) {
      count[char]++;
    } else {
      count[char] = 1;
    }
  }
  return count;
}
const input = charCount("naveen");
console.log(input);

// let str = "apple";
// let count = {};

// for (let char of str) {
//   count[char] = (count[char] || 0) + 1;
// }

// console.log(count);
