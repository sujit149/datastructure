// binary search
function binarySearch(arr, target) {
    let left = 0;
    let right = arr.length-1;
    while(left <= right) {
        let middle = Math.floor((right + left)/2);
        if (target === arr[middle]) {
            return middle;
        } else if (target < arr[middle]) {
            right = middle - 1;
        } else {
            left = middle + 1;
        }
    }
}

let arr = [-1,0,3,5,9,12];
let target = 5;
let res = binarySearch(arr, target);
console.log(res);