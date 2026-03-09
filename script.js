const items = document.querySelectorAll(".portfolio-item");

function showItems(){

const trigger = window.innerHeight * 0.85;

items.forEach((item,index)=>{

const top = item.getBoundingClientRect().top;

if(top < trigger){

setTimeout(()=>{
item.classList.add("show");
}, index * 300);

}

});

}

window.addEventListener("scroll",showItems);


let counterValue = 0;

const counterDisplay = document.getElementById("counterAppValue");
const counterMessage = document.getElementById("counterAppMessage");

function updateCounterDisplay(){

counterDisplay.textContent = counterValue;

if(counterValue < 0){

counterMessage.textContent = "Low Count";

}

else if(counterValue > 10){

counterMessage.textContent = "High Count";

}

else{

counterMessage.textContent = "";

}

}

function increaseCounter(){

counterValue++;
updateCounterDisplay();

}

function decreaseCounter(){

counterValue--;
updateCounterDisplay();

}

function resetCounter(){

counterValue = 0;
updateCounterDisplay();

}