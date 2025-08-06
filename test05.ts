//no parameter no return
function funC (){
    console.log('woow...')
    return 'i love you too'
}

//have parameter has return
function funD(n1: number, n2: number, n3: number): number {
    return n1 + n2 + n3;
}

console.log(funC());
let result = funD(10, 20, 30);
console.log(result)