// function countPrimes(n) {
//     let count = 0;

//     for(let i = 2; i<=n; i++) {
//         let isPrime = true;

//         for(let j = 2; j <= Math.sqrt(i); j++) {
//             if(i % j == 0) {
//                 isPrime = false;
//                 break;
//             }
//         }

//         if(isPrime) {
//             count++;
//         }
//     }

//     return count;
// }

// console.log(countPrimes(10));
// console.log(countPrimes(6));
// console.log(countPrimes(15));

function countPrimes(n) {
  let isPrime = new Array(n + 1).fill(true);

  isPrime[0] = false;
  isPrime[1] = false;

  for (let i = 2; i <= Math.sqrt(n); i++) {
    if (isPrime[i]) {
      for (let j = i * i; j <= n; j += i) {
        isPrime[j] = false;
      }
    }
  }

  let count = 0;

  for (let i = 2; i <= n; i++) {
    if (isPrime[i]) {
      count++;
    }
  }

  return count;
}

console.log(countPrimes(10)); // 4
console.log(countPrimes(6)); // 3
console.log(countPrimes(15)); // 6
