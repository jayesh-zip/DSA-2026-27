function factorialNum(n) {
  let fact = 1;

  for (let i = 2; i <= n; i++) {
    fact *= i;
  }

  return fact;
}

console.log(factorialNum(3)); // 6
console.log(factorialNum(1)); // 1
console.log(factorialNum(2)); // 2
console.log(factorialNum(4)); // 24
console.log(factorialNum(5)); // 120
