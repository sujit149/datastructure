// remove the element from an array
function removeElement(arr,num) {
    let x = 0;
    for(let i=0; i<arr.length;i++) {
        if (arr[i] !== num) {
            arr[x] = arr[i];
            x = x+1;
        }
    }
    return arr;
}

let arr  = [3,1,3,4,3,3,3,7];
let num = 3;
let res = removeElement(arr,num);
console.log(res);