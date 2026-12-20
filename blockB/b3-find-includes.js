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