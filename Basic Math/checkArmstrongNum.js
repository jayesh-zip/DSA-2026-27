function isArmstrongNum(n) {
  if (n < 0) return false;

  let originalNum = n;
  let num = n;
  let digits = n.toString().length;
  let sum = 0;
  
  while(num > 0) {
    let digit = num % 10;

    sum += digit ** digits;

    num = Math.floor(num / 10);
  }

//   console.log(sum);
  if(sum == originalNum) return true;

  return false;
}


console.log(isArmstrongNum(153));  // true
console.log(isArmstrongNum(123));  // false
console.log(isArmstrongNum(9474)); // true
console.log(isArmstrongNum(0));    // true