//add(a, b)를 function 버전(add1)과 arrow 버전(add2) 두 개로 만들고 
// 둘 다 console.log(add1(2, 3)), console.log(add2(2, 3))

function add1 (a,b) {
    return a+b
}
console.log(add1(2, 3))


const add2 = (a,b) => a+b
console.log(add2(2, 3))
