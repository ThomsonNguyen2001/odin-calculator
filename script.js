let calculator = {
    num1: "",
    num2: "",
    operator: "",
}

function add(num1, num2){
    return num1 + num2;
}

function subtract(num1, num2){
    return num1 - num2;
}

function multiply(num1, num2){
    return num1 * num2;
}

function divide(num1, num2){
    return num1 / num2;
}

function operate(num1, num2, operator){
    switch(operator){
        case "+":
            return add(num1, num2);
        case "-":
            return subtract(num1, num2);
        case "*":
            return multiply(num1, num2);
        case "/":
            return divide(num1, num2);
        default:
            console.log("Unknown operator detected.")
    }
}

const numBtns = document.querySelectorAll(".numBtn");
const operatorBtns = document.querySelectorAll(".operatorBtn");

const result = document.querySelector(".result");
numBtns.forEach((btn) => {
    btn.addEventListener("click", () =>{
        updateNum(btn.textContent);
        result.textContent += btn.textContent;
    })
})

function updateNum(num){
    if(calculator.operator == "") {
        calculator.num1 += num;
    } else {
        calculator.num2 += num;
    }
}