const display = document.getElementById('display');
let finished = false;

function clearDisplay() {
    display.value = '';
    finished = false;
}

function appendNumber(key) {
    if (!/^[0-9+*/-]$/.test(key)) return;
    if (display.value === 'Error' || (finished && /\d/.test(key))) clearDisplay();
    display.value += key;
    finished = false;
}

function calculateResult() {
    if (!display.value || finished) return;

    // A previous result can be a decimal or use exponential notation.
    const number = /-?\d+(?:\.\d+)?(?:e[+-]?\d+)?/y;
    const expression = display.value;
    let total = 0;
    let term = 0;
    let operator = '+';
    let index = 0;

    while (true) {
        number.lastIndex = index;
        const match = number.exec(expression);
        if (!match) {
            display.value = 'Error';
            return;
        }
        const value = Number(match[0]);
        if (operator === '+' || operator === '-') {
            total += term;
            term = operator === '+' ? value : -value;
        } else if (operator === '*') {
            term *= value;
        } else if (operator === '/') {
            term /= value;
        } else {
            display.value = 'Error';
            return;
        }
        index = number.lastIndex;
        if (index === expression.length) break;
        operator = expression[index++];
    }

    const result = total + term;
    display.value = Number.isFinite(result) ? String(result) : 'Error';
    finished = true;
}
