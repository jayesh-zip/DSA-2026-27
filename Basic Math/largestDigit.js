function findLargestDigit(n) {
  let num = Math.abs(n);

  if (num == 0) return 0;

  let largestDigit = 0;

  while (num > 0) {
    let digit = num % 10;

    if (digit > largestDigit) largestDigit = digit;

    num = Math.floor(num / 10);
  }

  return largestDigit;
}

console.log(findLargestDigit(123456));
console.log(findLargestDigit(123567));
console.log(findLargestDigit(123459));
console.log(findLargestDigit(12340));
