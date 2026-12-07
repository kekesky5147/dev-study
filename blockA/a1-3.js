//blockA/a1-3.js — 나쁜 예 고치기
//아래는 바깥 변수에 의존하고, return 대신 안에서 console.log하는 함수예요. parameter로 받아 return하도록 고치세요.

//let userName = "Caffy";
// function makeTitle() {
//   console.log("Chat with " + userName);
// }
// makeTitle();

let userName = "caffy";
function makeTitle(userName) {
    return "Chat with" + userName
}
const title = makeTitle(userName)
console.log(title)