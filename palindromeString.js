const str = 'mabdam';

function palindrome(str) {
    let left = 0, right = str.length - 1;

    while (left <= right) {
        if (str[left] === str[right]) {
            left++;
            right--;
        } else if (str[left+1] === str[right] || str[right-1] === str[left]) {
            left++;
            right--;
        } else {
            return false;
        }
    }

    return true;
}

console.log(palindrome(str));