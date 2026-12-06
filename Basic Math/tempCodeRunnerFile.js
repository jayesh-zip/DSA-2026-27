function isPerfectNum(n) {

  if (n <= 1) return false;
  let sum = 0;

  for(let i = 2; i <= n / 2; i++) {
    if(n % i === 0){
        sum += i;
    }
  }

  if(sum == n) return true;

  return false;
}

console.log(isPerfectNum(6));
console.log(isPerfectNum(12));
console.log(isPerfectNum(15));
