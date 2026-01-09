// find the single number in an array

// first approach

function findSingleNumber(nums) {
    // take a object to store the result
    let res = 0;
    let hash = {};
    for(let i=0; i< nums.length;i++) {
        if(!hash[nums[i]]) {
        hash[nums[i]] = 1;
        } else {
            hash[nums[i]]++;
        }
    }
    console.log(hash)
    for(let i= 0; i< nums.length;i++) {
        if(hash[nums[i]] == 1) {
           return nums[i];
        }
    }
}

let nums = [4,1,2,1,2];
let res = findSingleNumber(nums);




// second Approach  using Xor

// using second approach (using Xor)

// function findSingleNumber(nums) {
//     let Xor = 0;
//     for (let i=0; i< nums.length; i++) {
//         Xor = Xor + nums[i];
//     }
//     return Xor;
// }

// let nums = [4,1,2,1,2];
// let res = findSingleNumber(nums);