let a = [1, 2, 3, 4];
let b = [5, 4, 6, 7];
let result = [];
for (let i = 0; i < a.length; i++) {
  for (let j = 0; j < b.length; j++) {
    if (a[i] === b[j]) {
      result.push(a[i]);
      break;
    }
  }
}
console.log(result);
