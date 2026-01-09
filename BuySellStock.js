// write a code to find the maximum profit from buying and selling a stock given an array of prices where the index represents the day. if no profit then reurn the 0

let arr = [7,1,5,3,6,4];
let min = arr[0];
let maxProfit = 0;
for (let i = 0; i < arr.length; i++) {
    if (min > arr[i]) {
        min = arr[i];
    }
    let profit  =  arr[i] -  min;
    if (profit > maxProfit) {
        maxProfit = profit
    }
}
if(maxProfit <= 0) {
    maxProfit  = 0;
}
console.log(min);
console.log(maxProfit);