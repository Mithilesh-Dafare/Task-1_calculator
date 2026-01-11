const display = document.getElementById('display');

function appendToDisplay(input) {
    const currentValue = display.value;
    const lastChar = currentValue.slice(-1);
    const operators = ['+', '-', '*', '/'];

    // Validation: Prevent starting with an operator (except minus)
    if (currentValue === "" && operators.includes(input) && input !== '-') return;

    // Validation: Prevent consecutive operators
    if (operators.includes(input) && operators.includes(lastChar)) return;

    // Validation: Prevent multiple decimals in a single number segment
    if (input === '.') {
        const parts = currentValue.split(/[\+\-\*\/]/);
        if (parts[parts.length - 1].includes('.')) return;
    }

    display.value += input;
}

function clearDisplay() {
    display.value = "";
}

function deleteLast() {
    display.value = display.value.slice(0, -1);
}

function calculate() {
    if (display.value === "") return;

    try {
        // Function() is a slightly safer way to parse math strings than eval()
        const result = new Function('return ' + display.value)();
        
        // Handle division by zero or Infinity
        if (!isFinite(result)) {
            display.value = "Error";
            setTimeout(clearDisplay, 1500);
        } else {
            // Fix long decimals
            display.value = Number(result.toFixed(4)).toString();
        }
    } catch (error) {
        display.value = "Error";
        setTimeout(clearDisplay, 1500);
    }
}