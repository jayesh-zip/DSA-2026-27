function countOddDigit(n) {
    let num = Math.abs(n);
    let currentNum;
    let count = 0;

    while(num > 0) {
        currentNum = num % 10;
        
        num = Math.floor(num / 10);
        
        count = currentNum % 2 !== 0 ? count + 1 : count; 
        // console.log(count)
    }

    return count;
}


console.log(countOddDigit(12345));