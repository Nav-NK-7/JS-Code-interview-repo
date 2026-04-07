let arr = [20, 30, 40, 50];
let large = [...new Set(arr)].sort((a, b) => b - a);
console.log(large[1]);
