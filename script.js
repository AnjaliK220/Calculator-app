const display = document.getElementById("display");
const previousDisplay = document.getElementById("previous-display");

let currentInput = "0";
let isCalculated = false;

function updateDisplay() {
    display.innerText = currentInput;
}

function appendNumber(num) {
    if (isCalculated) {
        currentInput = num;
        isCalculated = false;
    } else {
        if (currentInput === "0" && num !== ".") {
            currentInput = num;
        } else {
            if (num === "." && currentInput.includes(".")) return;
            currentInput += num;
        }
    }
    updateDisplay();
}

function appendOperator(op) {
    if (isCalculated) isCalculated = false;
    
    const lastChar = currentInput.slice(-1);
    if (["+", "-", "*", "/", "%"].includes(lastChar)) {
        currentInput = currentInput.slice(0, -1) + op;
    } else {
        currentInput += op;
    }
    updateDisplay();
}

function clearScreen() {
    currentInput = "0";
    previousDisplay.innerText = "";
    updateDisplay();
}

function deleteLast() {
    if (currentInput.length > 1) {
        currentInput = currentInput.slice(0, -1);
    } else {
        currentInput = "0";
    }
    updateDisplay();
}

function calculate() {
    try {
        let expression = currentInput;
        previousDisplay.innerText = expression + " =";
        
        let result = eval(expression);

        if (result === Infinity || isNaN(result)) {
            currentInput = "Error";
        } else {
            currentInput = Number(result.toFixed(4)).toString();
        }
        
        isCalculated = true;
    } catch (error) {
        currentInput = "Syntax Error";
        isCalculated = true;
    }
    updateDisplay();
}

document.addEventListener("keydown", function(event) {
    const key = event.key;

    if (key >= "0" && key <= "9") appendNumber(key);
    if (key === ".") appendNumber(key);
    if (["+", "-", "*", "/"].includes(key)) appendOperator(key);
    if (key === "%") appendOperator(key);
    if (key === "Enter" || key === "=") calculate();
    if (key === "Backspace") deleteLast();
    if (key === "Escape") clearScreen();
});