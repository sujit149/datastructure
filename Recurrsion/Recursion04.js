// factorial using recursion

// factorial using recursion

function fact(n) {
    if (n == 1) return 1;
    return n * fact(n-1);
}

let res = fact(5);
console.log(res);