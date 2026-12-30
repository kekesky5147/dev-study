//메서드        return	    못 찾으면
//filter       [배열]         []           
//find           값          undefined
//includes     true/false        false
//indesOf       index값       -1
//reduce        합산된값       undefine



// getTotal(prices): 가격 배열을 받아 합계를 return


function getTotal (prices) {
    return prices.reduce((sum, num)=> sum+num,0)
}

console.log(getTotal([1200, 3500, 800])); // 5500

// R3 hasTag(tags, tag): 태그 배열에 그 태그가 있으면 true → hasTag(['new', 'sale'], 'sale')은 true
const products = [
  { id: 1, name: 'Coffee', price: 5, inStock: true },
  { id: 2, name: 'Tea', price: 3, inStock: false },
  { id: 3, name: 'Cake', price: 7, inStock: true },
];
//R1 getInStock(products): inStock이 true인 상품만 return → Coffee, Cake

function getInStock(products) {
    return products.filter((item)=> item.inStock===true)
}
console.log(getInStock(products))

// R2 findProduct(products, id): id가 같은 상품 1개를 return → findProduct(products, 3)은 Cake
function findProduct(products, id) {
    return products.find((item)=>item.id===id)
}

console.log(findProduct(products, 3))

// R3 hasTag(tags, tag): 태그 배열에 그 태그가 있으면 true → hasTag(['new', 'sale'], 'sale')은 true
function hasTag(tags, tag) {
    return tags.includes(tag)
}
console.log(hasTag(['new', 'sale'], 'sale')); // 기대값: true
console.log(hasTag(['new', 'sale'], 'hot'));  // 기대값: false

// R4 getTotalPrice(products): 모든 상품 price의 합계를 return → 15
function getTotalPrice(products){
    return products.reduce((acc,product)=> acc + product.price,0)
}
console.log(getTotalPrice(products))
