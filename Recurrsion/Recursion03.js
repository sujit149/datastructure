//sum of all element in an array
let arr = [5,3,2,0,1];
function sumArr(n) {
    if (n == 0) return arr[n];
    return arr[n] + sumArr(n-1);
}


console.log(sumArr(arr.length-1));




//sum of odd element in an array
// let arr = [5,3,2,0,1,4,6,7];
function sumArr(n) {
    isOdd = arr[n] % 2 != 0;
    if (n == 0) 
    return isOdd ? arr[n] : 0;
    
    return isOdd ? arr[n] + sumArr(n-1) : 0 + sumArr(n-1);
}


console.log(sumArr(arr.length-1));
