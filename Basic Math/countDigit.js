function countDigit(n) {
  let num = Math.abs(n);

  if (num == 0) return 1;

  let count = 0;
  while (num > 0) {
    num = Math.floor(num / 10);

    count++;
  }

  return count;
}

console.log(countDigit(12345));
console.log(countDigit(-123001));
