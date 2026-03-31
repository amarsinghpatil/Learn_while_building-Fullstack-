const secondLi = document.getElementById('second-li');
const firstLi = document.querySelector("li");
const alllist = document.querySelectorAll("li");

console.log("firstLi:", firstLi);
console.log('secondLi:', secondLi);
console.log("alllist:", alllist);
console.log('hello,', document.getElementById('one').textContent);

function changeList() {

    secondLi.innerText = "I am Second Li";
    firstLi.innerText = "I am First Li";
    
 }

   function changeBgcolory() {
    firstLi.style.backgroundColor = "yellow";
    
   } 

   function changeBgcolorp() {
    firstLi.style.backgroundColor = "pink";
   }