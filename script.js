const display = document.getElementById("display");

let firstNumber = "";
let secondNumber = "";
let currentOperator = null;
let resultDisplayed = false;

function add(a,b){
    return a+b;
}

function subtract(a,b){
    return a-b;
}

function multiply(a,b){
    return a*b;
}

function divide(a,b){
    if(b===0){
        return "Nice try 😏";
    }
    return a/b;
}

function operate(operator,a,b){

    a = Number(a);
    b = Number(b);

    switch(operator){

        case "+":
            return add(a,b);

        case "-":
            return subtract(a,b);

        case "*":
            return multiply(a,b);

        case "/":
            return divide(a,b);

        default:
            return null;
    }
}

function updateDisplay(value){
    display.textContent = value;
}

document.querySelectorAll(".number").forEach(button=>{

button.addEventListener("click",()=>{

if(resultDisplayed){
    firstNumber="";
    currentOperator=null;
    resultDisplayed=false;
}

if(currentOperator===null){
    firstNumber += button.textContent;
    updateDisplay(firstNumber);
}
else{
    secondNumber += button.textContent;
    updateDisplay(secondNumber);
}

});
});

document.querySelectorAll(".operator").forEach(button=>{

button.addEventListener("click",()=>{

if(firstNumber==="") return;

if(secondNumber!==""){
    evaluate();
}

currentOperator = button.textContent;

});

});

function evaluate(){

if(
firstNumber==="" ||
secondNumber==="" ||
currentOperator===null
){
return;
}

let result = operate(
currentOperator,
firstNumber,
secondNumber
);

if(typeof result==="number"){
    result = Math.round(result * 1000) / 1000;
}

updateDisplay(result);

firstNumber = result.toString();
secondNumber = "";
resultDisplayed = true;
}

document.querySelector(".equals")
.addEventListener("click",evaluate);

document.querySelector(".clear")
.addEventListener("click",()=>{

firstNumber="";
secondNumber="";
currentOperator=null;

updateDisplay("0");

});

document.querySelector(".backspace")
.addEventListener("click",()=>{

if(resultDisplayed) return;

if(currentOperator===null){

firstNumber =
firstNumber.slice(0,-1);

updateDisplay(firstNumber || "0");

}
else{

secondNumber =
secondNumber.slice(0,-1);

updateDisplay(secondNumber || "0");

}

});

document.querySelector(".decimal")
.addEventListener("click",()=>{

if(currentOperator===null){

if(!firstNumber.includes(".")){
firstNumber += ".";
updateDisplay(firstNumber);
}

}
else{

if(!secondNumber.includes(".")){
secondNumber += ".";
updateDisplay(secondNumber);
}

}

});

document.addEventListener("keydown",(e)=>{

const key = e.key;

if(!isNaN(key)){
document
.querySelectorAll(".number")
.forEach(btn=>{
if(btn.textContent===key){
btn.click();
}
});
}

if(["+","-","*","/"].includes(key)){
document
.querySelectorAll(".operator")
.forEach(btn=>{
if(btn.textContent===key){
btn.click();
}
});
}

if(key==="Enter"){
document.querySelector(".equals").click();
}

if(key==="Backspace"){
document.querySelector(".backspace").click();
}

if(key==="Escape"){
document.querySelector(".clear").click();
}

if(key==="."){
document.querySelector(".decimal").click();
}

});