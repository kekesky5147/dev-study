const orders = ["soup", "bread", "steak"]
for (const order of orders) {
    console.log(order + " 나왔습니다")
}

const prices = [1000, 2000, 500];
let total = 0
for (const p of prices) {
    total = total + p
    console.log(total)
}

console.log(total)