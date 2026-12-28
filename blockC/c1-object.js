const products = [
  { id: 1, name: 'Coffee', price: 5, inStock: true },
  { id: 2, name: 'Tea', price: 3, inStock: false },
];
// getTotalPrice(products): 모든 price의 합계를 return → 8

function getTotalPrice(products) {
    return products.reduce((acc,priceTotal )=> acc + priceTotal.price, 0)
}

console.log(getTotalPrice(products))

const user = { id: 7, name: 'Mina', age: 25, plan: 'free' };
// 1) name을 꺼내서 출력 → 'Mina'
console.log(user.name)
// 2) plan을 'pro'로 바꾸기 (유료 결제한 상황)
user.plan = 'pro'
console.log(user.plan)
// 3) 없던 property email: 'mina@test.com' 추가
user.email = 'mina@test.com'
console.log(user.email)
// 4) user 전체를 출력해서 2), 3)이 반영됐는지 확인
console.log(user)
// isPro(user): plan이 'pro'면 true를 return
function isPro(user) {
    return user.plan === 'pro'
}
console.log(isPro(user))