function isPalindrome(n) {
    if(n < 0) return false; 

    const s = n.toString();

    let left = 0, right = s.length - 1;

    while(left < right) {
        if(s[left] != s[right]) {
            return false;
        }
        left++;
        right--;
    }

    return true;
}

console.log(isPalindrome(123456));
console.log(isPalindrome(-123456));
console.log(isPalindrome("mom"));
console.log(isPalindrome("test"));
console.log(isPalindrome(0));
console.log(isPalindrome(1));