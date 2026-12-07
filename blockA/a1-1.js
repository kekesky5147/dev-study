//add(a, b)를 function으로 하나, arrow function addArrow로 하나 만들고, 둘 다 console.log로 결과 확인.

function add (a,b) {
    return a+b
}
console.log(add(3,4))

const addArrow = (a,b) => a+b
console.log(addArrow(3,4))