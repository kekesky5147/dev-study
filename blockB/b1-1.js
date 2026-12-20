//const nums = [3, 7, 10];을 만들고 for...of로 하나씩 출력. 마지막에 nums.length도 출력.

const nums = [3,7,10]
let total = 0
for (const n of nums) {
    console.log(n)
}

console.log(nums.length)