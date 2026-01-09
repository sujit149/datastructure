// write a program that searches for a element in an aaray and return the index of element if not found return -1

// function getIndexOfArray(element) {
// let arr = [9,1,8,2,3,5,4];
// let indexValue = -1;

// for (let i = 0; i< arr.length; i++) {
//     if (arr[i] === element) {
//         indexValue =  i;
//     }
// } 
// return indexValue;
// }

// let res = getIndexOfArray(8);
// console.log(res);


// write a function that returns the negative numbers in an array
// function getNegativeNumbers(arr) {
//     let count = 0;
//     for(let i= 0 ; i< arr.length; i++) {
//         if (arr[i] < 0) {
//             count++;
//         }
//     }
//     return count;
// }

// let arr  = [10,20,-30,-40,50,-85];
// let res  = getNegativeNumbers(arr);
// console.log(res);

// find largest number in an array

// function getLargestNumber(arr) {
//     let largestNumber = arr[0];
//     for(let i = 0; i< arr.length; i++) {
//         if (arr[i] > largestNumber) {
//             largestNumber  = arr[i];
//         }
        
//     }
//     return largestNumber;
// }

// let arr = [10,5,2,8,17,9,16,11];
// let res = getLargestNumber(arr);
// console.log(res);


// find second largest number in an aaray

// function getlargestNumber(arr) {
//     let largestNumber = arr[0];
//     let secondLargestNumber = arr[0];
//     for(let i =0 ; i< arr.length; i++) {
//         if (largestNumber < arr[i]) {
//             secondLargestNumber = largestNumber;
//             largestNumber = arr[i];
//         }else if (arr[i] > secondLargestNumber && arr[i] != largestNumber) {
//           secondLargestNumber = arr[i];  
//         }
//     }
    
//     return secondLargestNumber;
// }

// let arr = [98,45,10,65,101,205,1,4,7,205];
// let res = getlargestNumber(arr);
// console.log(res);




// count of number

// function getCount(number) {
// let count = 0 ;
// while(number > 0) {
//     number = (Math.floor(number / 10));
//     count++;
// }
// return count;
// }
// let number = 123456;
// let res  = getCount(number);
// console.log(res);

// palindrome number

// palindrome Number
// function getPalindromeNumber(num) {
//     let originalNum = num
//     let rev = 0;
//     while(num > 0) {
//         // get last digit (using mod num % 10)
//         let rem = (num % 10);
//         console.log(rem);
//         // add this to reverse number
//         rev = (rev * 10) + rem;
//         // remove the last digit also use Math.floor to remove the decimaal value
//         num =Math.floor(num / 10);
//     }
//     console.log(rev);
//     console.log(num);
//     if (rev === originalNum) {
//         return true;
//     } else {
//     return false;
//     }
    
// }
// let num = 2552;
// let res = getPalindromeNumber(num);
// console.log(res);


// Reverse Number logic for both positive and negative number


// Reverse the integer

// function reverseInteger(num) {
//     let originalNum = num;
//     let rev = 0;
//     num =  Math.abs(num);
//     while(num > 0) {
//         last = num % 10;
//         rev = (rev * 10) + last;
//         num = Math.floor(num/10);
//     }
//    return originalNum < 0 ? -rev : rev 
// }

// let res = reverseInteger(-98765);
// console.log(res);

// return the unique element in ana array

// let arr = [0,0,1,1,1,2,2,3,3,4];
// let x = 0;
// for(let i = 0; i< arr.length;i++) {
//     if (arr[i] > arr[x]) {
//         x = x+1;
//         arr[x] = arr[i];
//     }
    
// }
// console.log(arr);



// reverse the string (given as array of characters)

// let string = ["h","e","l","l","o"];
// let newString = "";
// for(let i = string.length-1; i >= 0; i-- ) {
//      newString = newString + string[i];
// }
// console.log(newString);


// reverse the string (given as array of characters) and not to use extra variable to store an array

let s = ["h","e","l","l","o"];
let n = s.length;
let halfArray =Math.floor(n/2);
for (let i = 0; i < halfArray; i++) {
    let temp = s[i];
    s[i] = s[(s.length-1)-i];
    s[(s.length-1)-i] = temp;
}
console.log(s);