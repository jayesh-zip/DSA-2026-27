function revereseNum(n) {
    let isNegative = n < 0;

    let num = Math.abs(n);
    let rev = 0;
    
    while(num > 0) {
        let digit = num % 10;

        rev = rev * 10 + digit;

        num = Math.floor(num / 10);
    }

    if(isNegative) return -rev;

    return rev;
}

console.log(revereseNum(12345));
console.log(revereseNum("01234"));
console.log(revereseNum("-01254"));