// selection sort
function selectionSort(arr) {
    let n = arr.length;
    for(let i= 0; i< n-1;i++) {
        // find minimum number
        let min = i;
        for(let j=i+1; j< n; j++) {
            if (arr[j] < arr[min]) {
                min = j;
            }
        // swap the found minimum number with the first number and with i this number increases
            let temp = arr[i];
            arr[i] = arr[min];
            arr[min] = temp;
        }
    }
    return arr;
}

let arr = [7,1,5,4,3,2];
let res = selectionSort(arr);
console.log(res);