let a1 = [5,4,3,2,1];
for(let i =0; i< a1.length-1; i++) {
    // console.log(a1[i]);
}

let b1 = "Sujeetuu";
let res = "";
let count = 0;

for (let i =0; i< b1.length-1; i++) {
    for(let j= i+1; j< b1.length;j++) {
        if (b1[i] == b1[j]) {
            // console.log("Duplicate char found: ", b1[i] );
            count++;
        }
        
    }
    if (count > 0) {
    console.log("duplicate value is", b1[i], "and its count is", count);
    }
    count = 0;
}