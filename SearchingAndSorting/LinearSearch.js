// Linear Search (return the index of targeted number)

function linearSearch(arr, n) {
    for(let i=0; i< arr.length; i++) {
        if (arr[i] === n) {
            return i;
        }
    }
    return -1;
}

let arr = [4,9,1,0,2];
let res = linearSearch(arr,0);
console.log(res);