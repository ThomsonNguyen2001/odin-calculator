let calculator = {
    num1: "",
    num2: "",
    operator: "",
    result: "",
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
    let int1 = parseInt(num1);
    let int2 = parseInt(num2);
    switch(operator){
        case "+":
            return add(int1, int2);
        case "-":
            return subtract(int1, int2);
        case "x":
            return multiply(int1, int2);
        case "/":
            return divide(int1, int2).toFixed(5);
        default:
            console.log("Unknown operator detected.")
    }
}

const numBtns = document.querySelectorAll(".numBtn");
const operatorBtns = document.querySelectorAll(".operatorBtn");
const equalBtn = document.querySelector(".equalBtn");
const clearBtn = document.querySelector(".clearBtn");

const result = document.querySelector(".result");

numBtns.forEach((btn) => {
    btn.addEventListener("click", () =>{
        if (result != ""){
            clearScreen();
            calculator.result = "";
        }
        updateNum(btn.textContent);
        result.textContent += btn.textContent;
    })
})

operatorBtns.forEach((btn) => {
    btn.addEventListener("click", () =>{
        if (calculator.operator != "") {
            resetOperatorBtn(operatorBtns);
        }

        if(calculator.num1 == "" && result != "") {
            calculator.num1 = calculator.result;
            calculator.result = "";
        }
        
        updateOperator(btn.textContent);
        clearScreen();
        btn.style.backgroundColor = "gray";
    })
})

equalBtn.addEventListener("click", () => {
    if (calculator.num2 == "0" && calculator.operator == "/") {
        alert("Hey... you know what you did.");
        clearScreen();
        resetOperatorBtn(operatorBtns);
        resetCalc();
    } else if (calculator.num1 != "" && calculator.num2 != "" && calculator.operator != ""){
        clearScreen();
        resetOperatorBtn(operatorBtns);
        let solution = operate(calculator.num1, calculator.num2, calculator.operator);
        console.log(solution);
        result.textContent = solution;
        calculator.num1 = "";
        calculator.num2 = "";
        calculator.operator = "";
        calculator.result = solution;
    }
})

clearBtn.addEventListener("click", () => {
    clearScreen();
    resetOperatorBtn(operatorBtns);
    resetCalc();
})

function updateNum(num){
    if(calculator.operator == "") {
        calculator.num1 += num;
    } else {
        calculator.num2 += num;
    }
}

function updateOperator(operator) {
    calculator.operator = "";
    calculator.operator = operator;
}

function clearScreen() {
    result.textContent = "";
}

function resetOperatorBtn(buttonList) {
    buttonList.forEach((btn) =>{
        btn.style.backgroundColor = "lightgray";
    })
}

function resetCalc(){
    calculator.num1 = "";
    calculator.num2 = "";
    calculator.operator = "";
}