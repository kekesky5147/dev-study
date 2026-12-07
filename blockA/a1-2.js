//② blockA/a1-2.js — greet를 return으로
//greet(name)을 arrow function으로 만들어서 "Hello, 민석!" 같은 문자열을 return. 
// 함수 안에서는 console.log 하지 않기! 밖에서 변수에 받아서 출력.


function greet(name) {
    return "Hello, Minseok!"
}
console.log(greet())


const message = greet("민석");
console.log(message);

