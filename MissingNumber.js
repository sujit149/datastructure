// Find the missing number in an array containing n distinct numbers taken from 0, 1, 2, ..., n.

function findMissingnumber(nums) {
    let n = nums.length;
   let totalSum = n * ((n+1)/2);
   let partialSum = 0;
   for (let i=0; i< n; i++) {
       partialSum = partialSum + nums[i];
   }
   return totalSum - partialSum;
}

let nums = [4,0,2,1,5];
let res = findMissingnumber(nums);
console.log(res);