// Remove the dupllicates from first five elements in an sorted array in ascesding order upto first 5 element and return the count of unique element from array
// [0,0,1,1,1,2,2,3,3,4] 

// function getUniqueCount(arr) {
// let x= 0;
// for(let i= 0 ; i< arr.length; i++) {
// if(arr[i] > arr[x]) {
//     x = x + 1;
//     arr[x] = arr[i];
// }
//     }
//     return arr;
// }

// let arr = [0,0,1,1,1,2,2,3,3,4];
// let res = getUniqueCount(arr);
// console.log(res);


//sort an array in ascending order

let arr = [5,2,9,1,5,6];
for (let i = 0; i<arr.length; i++) {
    let temp;
    for(let j = 0;j<arr.length; j++) {
        if (arr[i] > arr[j]) {
            temp = arr[i];
            arr[i] = arr[j];
            arr[j] = temp;
        }
    }
}
console.log(arr);