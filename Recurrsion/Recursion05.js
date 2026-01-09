// Given an integer n , return true if it is a power of two othrewise false
 

// example I?P = n= 1;  output = true   ex. 2] n= 16; output true as 2~4 = 16

function findPowerOfTwo(n) {
    if (n == 1) {
        return true;
    } else if(n % 2 !== 0 || n < 1) {
        return false;
    }
    return findPowerOfTwo(n/2);
}

let res  = findPowerOfTwo(6);
console.log(res);