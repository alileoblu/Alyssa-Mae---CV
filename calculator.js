(() => {
    const resultDisplay = document.getElementById("calcResult");
    const expressionDisplay = document.getElementById("calcExpression");
    const keys = document.querySelector(".calc-keys");

    let currentInput = "0";
    let previousInput = "";
    let operator = null;
    let shouldReset = false;

    function updateDisplay() {
        resultDisplay.textContent = currentInput;
        expressionDisplay.textContent = previousInput && operator
            ? `${previousInput} ${operatorSymbol(operator)}`
            : "";
    }

    function operatorSymbol(value) {
        return ({ "/": "÷", "*": "×", "-": "−", "+": "+" })[value] || value;
    }

    function clearAll() {
        currentInput = "0";
        previousInput = "";
        operator = null;
        shouldReset = false;
        updateDisplay();
    }

    function appendNumber(value) {
        if (shouldReset) {
            currentInput = value === "." ? "0." : value;
            shouldReset = false;
        } else if (value === ".") {
            if (!currentInput.includes(".")) {
                currentInput += ".";
            }
        } else {
            currentInput = currentInput === "0" ? value : currentInput + value;
        }
        updateDisplay();
    }

    function chooseOperator(nextOperator) {
        if (operator && !shouldReset) {
            calculate();
        }
        previousInput = currentInput;
        operator = nextOperator;
        shouldReset = true;
        updateDisplay();
    }

    function calculate() {
        if (!operator || previousInput === "") return;

        const first = Number(previousInput);
        const second = Number(currentInput);
        let answer;

        switch (operator) {
            case "+": answer = first + second; break;
            case "-": answer = first - second; break;
            case "*": answer = first * second; break;
            case "/":
                if (second === 0) {
                    currentInput = "Cannot divide by 0";
                    previousInput = "";
                    operator = null;
                    shouldReset = true;
                    updateDisplay();
                    return;
                }
                answer = first / second;
                break;
            default: return;
        }

        currentInput = String(Number(answer.toPrecision(12)));
        previousInput = "";
        operator = null;
        shouldReset = true;
        updateDisplay();
    }

    function deleteLast() {
        if (shouldReset || currentInput.length <= 1 || currentInput === "Cannot divide by 0") {
            currentInput = "0";
            shouldReset = false;
        } else {
            currentInput = currentInput.slice(0, -1);
        }
        updateDisplay();
    }

    function percent() {
        const value = Number(currentInput);
        if (Number.isFinite(value)) {
            currentInput = String(value / 100);
            updateDisplay();
        }
    }

    keys.addEventListener("click", (event) => {
        const button = event.target.closest("button");
        if (!button) return;

        const { value, action } = button.dataset;

        if (action === "clear") clearAll();
        else if (action === "delete") deleteLast();
        else if (action === "percent") percent();
        else if (action === "equals") calculate();
        else if (["+", "-", "*", "/"].includes(value)) chooseOperator(value);
        else if (value !== undefined) appendNumber(value);
    });

    document.addEventListener("keydown", (event) => {
        if (/^[0-9.]$/.test(event.key)) appendNumber(event.key);
        else if (["+", "-", "*", "/"].includes(event.key)) chooseOperator(event.key);
        else if (event.key === "Enter" || event.key === "=") {
            event.preventDefault();
            calculate();
        } else if (event.key === "Backspace") deleteLast();
        else if (event.key === "Escape") clearAll();
        else if (event.key === "%") percent();
    });

    updateDisplay();
})();
