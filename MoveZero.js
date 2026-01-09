// to move the zero to the end of the array

// move the zero to end in an array

function moveZero(nums) {
    let x= 0;
    for(let i=0; i< nums.length;i++) {
        if (nums[i] !== 0) {
            nums[x] = nums[i];
            x++;
        } 
    }
    for(let i= x; i<nums.length;i++) {
        nums[i] = 0;
    }
    return nums;
}


let nums = [0,1,0,8,5,6,7,0,0,12];
let res = moveZero(nums);
console.log(res);
// output  = [1,3,12,0,0]