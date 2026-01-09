// using recursssion sum of n numbers
function sum(n) {
    if(n==0) return 0;
    console.log(n);
    return n + sum(n-1);
}
let res = sum(5);
console.log(res);