const display = document.getElementById('display');

function appendVal(val) {
    if (val === '.') {
        if (display.value.includes('.')) {
            return;
        }
    }
    if (display.value === '0' && val !== '.') {
        display.value = val;
    } else {
        display.value += val;
    }
}

function clearDisplay() {
    display.value = '0';
}

function toggleSign() {
    if (display.value !== '0') {
        if (display.value.startsWith('-')) {
            display.value = display.value.slice(1);
        } else {
            display.value = '-' + display.value;
        }
    }
}

function calcSqrt() {
    let val = parseFloat(display.value);
    display.value = Math.sqrt(val);
}

function calculate() {
    try {
        let expr = display.value
            .replace(/\^/g, '**')
            .replace(/%/g, '/100');
        display.value = eval(expr);
    } catch (error) {
        display.value = 'Алдаа';
    }
}