// reversing string 

// let str = ["h","e","l","l","o"]
// let rev = "";
// for (let i= str.length-1;i >= 0;i--) {
//     console.log(str[i]);
//     rev = rev + str[i];
// }
// console.log(rev);


// reverse the string array without using the extra space



// reverse the string array without using the extra space

function reverseString(str) {
    let temp = "";
    let n = str.length;
    halfLen = Math.floor(n/2);
    for(let i=0; i< halfLen;i++) {
        temp = str[i];
        str[i] = str[n-1-i];
        str[n-1-i] = temp;
    }
    return str;
}


let str = ["h","e","l","l","o"];
let res = reverseString(str);
console.log(res);
