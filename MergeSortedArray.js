// Merge the sorted array

function mergeSortArray(n1,n2,m,n) {
  // used the pointer for Each array here p1 and p2 what we are doing here is we re comparign that pointer with each other and 
  // reducing it 
    let p1 = m-1;
    let p2 = n-1;
    
    for (let i =m+n-1; i>=0; i--) {
        if(p2 < 0 ) {
            break;
        }
        if((p1> 0) && n1[p1] > n2[p2]) {
            n1[i] = n1[p1];
            p1--;
        } else {
            n1[i] = n2[p2];
            p2--;
        }
    
}
  return n1  
    
}

let n1 = [0,0,1,1,2,5,6];
let n2 = [0,0,1,2,3];

let m =n1.length ;
let n = n2.length;

let res = mergeSortArray(n1,n2,m,n);
console.log(res);