const messages = [
  { id: 1, sender: 'user', text: '안녕' },
  { id: 2, sender: 'ai', text: '안녕하세요!' },
  { id: 3, sender: 'user', text: '오늘 날씨?' },
];
// getUserTexts(messages): user가 보낸 메시지의 text만 return → ['안녕', '오늘 날씨?']
function getUserTexts(messages) {
    return messages
    .filter((msg)=>msg.sender === 'user')
    .map((msg)=>msg.text)
}

console.log((getUserTexts(messages)))


const user = { id: 7, name: 'Mina', plan: 'pro' };

const { name, plan } = user;

console.log(name)
console.log(plan)

const product = { id: 1, item: 'Coffee', price: 5, inStock: true };
// 1) destructuring으로 name과 price를 한 번에 꺼내기
const {item,price,color} = product
// 2) 둘 다 출력 → 'Coffee', 5
console.log(item)
console.log(price)
// 3) 없는 이름표 color도 같이 꺼내 보고 무엇이 나오는지 확인
console.log(color)

function getPlanLabel(user) { 
    const {name, plan} = user
    return name + ' - ' + plan
    }

console.log(getPlanLabel({ id: 7, name: 'Mina', plan: 'pro' })); // 'Mina - pro'
console.log(getPlanLabel({ id: 3, name: 'Jo', plan: 'free' }));  // 'Jo - free'


// parameter 자리에서 destructuring해서 text만 뽑기
// → ['안녕', '안녕하세요!', '오늘 날씨?']

const texts = messages.map(({text})=>text)
console.log(texts)