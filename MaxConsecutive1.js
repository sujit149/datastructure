// to find the max consecutive one in an array(it is an binary array)


function getMaxConsecutiveOnes(nums) {
    let currentCount = 0;
    let maxCount = 0 ; 
    let finalCount = 0;
    for(let i= 0; i< nums.length; i++) {
        if(nums[i] === 1) {
            currentCount++;
        } else {
           maxCount = Math.max(currentCount,maxCount);
            currentCount = 0;
        }
    }
    // why we need this because the last sequence of ones might be the longest and the loop ends without updating maxCount
    return Math.max(currentCount,maxCount);
}

let nums = [1,1,0,1,1,1,4,1,1,1,1];
let res  = getMaxConsecutiveOnes(nums);
console.log(res);