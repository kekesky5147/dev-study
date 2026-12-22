// isBlocked(blockedIds, userId): 차단 목록에 있으면 true를 return
const blockedIds = [3, 7, 12];

function isBlocked(blockedIds, userId) {
    return blockedIds.includes(userId)
}


console.log(isBlocked(blockedIds, 7)); // 기대값: true
console.log(isBlocked(blockedIds, 5)); // 기대값: false


const nums = [1, 2, 3, 4];
const sum = nums.reduce((acc,num) => acc + num , 0)

console.log(sum)

//필수 ① [5, 10, 15]의 합을 reduce로 구하세요. → 30
const numbers = [5,10,15]
const sum2 = numbers.reduce((acc2,num2) => acc2 + num2, 0)

console.log(sum2)

// getTotal(prices) 함수를 만드세요. 가격 배열을 받아 합계를 return합니다.
// getTotal([1200, 3500, 800])

function getTotal(prices) {
    return prices.reduce ((acc, num)=>acc + num,0)
}

console.log(getTotal([1200, 3500, 800]))

const messages = [
  { id: 1, sender: 'user', tokens: 12 },
  { id: 2, sender: 'ai', tokens: 40 },
  { id: 3, sender: 'user', tokens: 8 },
];

function getTotalTokens (messages) {
    return messages.reduce((acc,msg)=>acc + msg.tokens,0)
}


console.log(getTotalTokens(messages))


// getTotalTokens(messages) → 60