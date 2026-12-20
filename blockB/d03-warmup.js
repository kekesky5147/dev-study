//나이(age)를 parameter로 받아서, 18 이상이면 true, 
// 아니면 false를 return하는 isAdult(age) 함수를 만드세요. if + early return 모양으로.

function isAdult(age) {
    if (age>=18) {
        return true
    } 
        return false
}

console.log(isAdult(20));
console.log(isAdult(15));
console.log(isAdult(18));