// isPro(user): plan이 'pro'면 true를 return

function isPro(user) {
    return user.plan === 'pro'
}


console.log(isPro({ name: 'Mina', plan: 'pro' }));  // true
console.log(isPro({ name: 'Jo', plan: 'free' }));   // false

const messages = [
  { id: 1, sender: 'user', text: '안녕' },
  { id: 2, sender: 'ai', text: '안녕하세요!' },
  { id: 3, sender: 'user', text: '오늘 날씨?' },
];

// messages에서 text만 뽑은 배열을 map으로 만들고 출력
// 기대값: ['안녕', '안녕하세요!', '오늘 날씨?']
console.log(messages.map((msg)=>msg.text))


// getSenders(messages): 모든 메시지의 sender만 뽑은 배열을 return
function getSenders(messages) {
    return messages.map((user)=>user.sender)
}
console.log(getSenders(messages)); // ['user', 'ai', 'user']

// getUserTexts(messages): user가 보낸 메시지의 text만 return

function getUserTexts(messages) {
    return messages
    .filter((msg)=>msg.sender==='user')
    .map((msg)=>msg.text)

  // 1) user가 보낸 메시지만 고른다 → ? filter
  // 2) 고른 것에서 text만 뽑는다 → ? map
  // 3) 결과를 return
}

console.log(getUserTexts(messages))

function getAiTexts (messages){
    return messages
    .filter((msg)=>msg.sender==='ai')
    .map((msg)=>msg.text)
}
console.log(getAiTexts(messages))