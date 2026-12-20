// 필수 ① const nums = [3, 8, 12, 5, 20]; 여기서 10 이상만 남긴 배열을 만드세요. → [12, 20]
// 필수 ② getPassed(scores, cutline) 함수를 만드세요. cutline 이상인 점수만 return합니다. 바깥 변수와 console.log는 쓰지 않습니다.
// getPassed([55, 80, 92, 40], 60) → [80, 92]
// 선택 ③ getUserMessages(messages)를 만드세요. sender가 'user'인 메시지만 return합니다.


const nums = [3, 8, 12, 5, 20];
const overTen = nums.filter((over) => over >= 10)
console.log(overTen)

function getPassed(scores, cutline) {
    return scores.filter((score) => score >= cutline)
}
console.log(getPassed([55, 80, 92, 40], 60))


const messages = [
  { id: 1, sender: 'user', text: '안녕' },
  { id: 2, sender: 'ai', text: '안녕하세요!' },
  { id: 3, sender: 'user', text: '오늘 날씨?' },
];

function getUserMessages(messages) {
    return messages.filter ((userMessage) => userMessage.sender === 'user')
}

console.log(getUserMessages(messages))