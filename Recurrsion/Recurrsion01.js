function print(num) {
    let n = 5;
    if (num  > n) 
        {
            return
        };
    console.log(num);
    printNumber = num + 1;
    print(num);
}

print(1);