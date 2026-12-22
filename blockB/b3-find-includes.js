// getPassed(scores, cutline): cutline 이상인 점수만 return
// console.log(getPassed([55, 80, 92, 40], 60)); // 기대값: [80, 92]
// console.log(getPassed([10, 20, 30], 50));     // 기대값: 직접 예상


function getPassed (scores, cutline) {
    return scores.filter((over) => over >=cutline)
}

console.log(getPassed([55, 80, 92, 40], 60)); // 기대값: [80, 92]
console.log(getPassed([10, 20, 30], 50)); 


// 1) 'blue'가 있는지 includes로 → true
// 2) 'green'이 몇 번째인지 indexOf로 → 2
// 3) 'pink'를 indexOf로 찾으면? → 예상하고 실행해서 확인
const colors = ['red', 'blue', 'green'];
console.log(colors.includes('blue'))
console.log(colors.indexOf('green'))
console.log(colors.indexOf('pink'))


// findUser(users, id) 함수를 만드세요. id가 같은 사용자 1명을 find로 return합니다.
const users = [
  { id: 1, name: 'John' },
  { id: 2, name: 'Pete' },
  { id: 3, name: 'Mary' },
];

function findUser (users, id) {
    return users.find((user) => user.id === id )
}

console.log(findUser(users, 2)); // 기대값: { id: 2, name: 'Pete' }
console.log(findUser(users, 9)); // 기대값: 직접 예상