// ===== GET DISPLAY ELEMENTS =====
const resultDisplay = document.getElementById('result');
const expressionDisplay = document.getElementById('expression');
 
// ===== STORE THE CURRENT EXPRESSION =====
let currentExpression = '';
let justCalculated = false; // tracks if "=" was just pressed
 
 
// ===== APPEND NUMBER OR OPERATOR TO EXPRESSION =====
function appendToDisplay(value) {
 
    // If user just pressed "=" and now types a number, start fresh
    if (justCalculated && !isNaN(value) || (justCalculated && value === '.')) {
        currentExpression = '';
        justCalculated = false;
    }
 
    // If user just pressed "=" and types an operator, continue from result
    if (justCalculated && isNaN(value) && value !== '.') {
        justCalculated = false;
        // currentExpression already holds the last result (set in calculate())
    }
 
    // Prevent double dots in a number  e.g. "5..3"
    if (value === '.') {
        // Get the last number in expression
        let parts = currentExpression.split(/[\+\-\*\/]/);
        let lastPart = parts[parts.length - 1];
        if (lastPart.includes('.')) return;
    }
 
    // Prevent two operators in a row (replace last operator if needed)
    const operators = ['+', '-', '*', '/'];
    if (operators.includes(value)) {
        if (currentExpression === '') return; // can't start with operator
        let lastChar = currentExpression.slice(-1);
        if (operators.includes(lastChar)) {
            // Replace the last operator
            currentExpression = currentExpression.slice(0, -1);
        }
    }
 
    // Add value to expression
    currentExpression += value;
 
    // Show expression on top (small text)
    // Replace * with × and / with ÷ for display only
    expressionDisplay.textContent = currentExpression
        .replace(/\*/g, ' × ')
        .replace(/\//g, ' ÷ ')
        .replace(/\+/g, ' + ')
        .replace(/\-/g, ' − ');
 
    // Show current input on result display
    resultDisplay.textContent = value;
    resultDisplay.classList.remove('error');
}
 
 
// ===== CALCULATE THE RESULT =====
function calculate() {
    if (currentExpression === '') return; // nothing to calculate
 
    try {
        // Evaluate the expression
        let answer = eval(currentExpression);
 
        // Handle division by zero
        if (!isFinite(answer)) {
            showError("Can't ÷ 0");
            return;
        }
 
        // Round to avoid floating point issues like 0.1+0.2 = 0.30000000004
        answer = parseFloat(answer.toFixed(10));
 
        // Show the full expression on top
        expressionDisplay.textContent =
            currentExpression
                .replace(/\*/g, ' × ')
                .replace(/\//g, ' ÷ ')
                .replace(/\+/g, ' + ')
                .replace(/\-/g, ' − ')
            + ' =';
 
        // Show answer on result display
        resultDisplay.textContent = answer;
        resultDisplay.classList.remove('error');
 
        // Save result so user can continue calculating from it
        currentExpression = String(answer);
        justCalculated = true;
 
    } catch (error) {
        showError('Error');
    }
}
 
 
// ===== CLEAR EVERYTHING =====
function clearAll() {
    currentExpression = '';
    justCalculated = false;
    resultDisplay.textContent = '0';
    expressionDisplay.textContent = '';
    resultDisplay.classList.remove('error');
}
 
 
// ===== DELETE LAST CHARACTER =====
function deleteLast() {
    if (justCalculated) {
        // If result was just shown, clear all
        clearAll();
        return;
    }
 
    // Remove last character
    currentExpression = currentExpression.slice(0, -1);
 
    // Update displays
    if (currentExpression === '') {
        resultDisplay.textContent = '0';
        expressionDisplay.textContent = '';
    } else {
        expressionDisplay.textContent = currentExpression
            .replace(/\*/g, ' × ')
            .replace(/\//g, ' ÷ ')
            .replace(/\+/g, ' + ')
            .replace(/\-/g, ' − ');
 
        // Show last character of expression as current result
        resultDisplay.textContent = currentExpression.slice(-1);
    }
 
    resultDisplay.classList.remove('error');
}
 
 
// ===== SHOW ERROR MESSAGE =====
function showError(message) {
    resultDisplay.textContent = message;
    resultDisplay.classList.add('error');
    expressionDisplay.textContent = '';
    currentExpression = '';
    justCalculated = false;
}
 
 
// ===== BONUS: KEYBOARD SUPPORT =====
document.addEventListener('keydown', function (event) {
    const key = event.key;
 
    if (key >= '0' && key <= '9') appendToDisplay(key);
    else if (key === '.') appendToDisplay('.');
    else if (key === '+') appendToDisplay('+');
    else if (key === '-') appendToDisplay('-');
    else if (key === '*') appendToDisplay('*');
    else if (key === '/') {
        event.preventDefault(); // prevent browser quick find
        appendToDisplay('/');
    }
    else if (key === '%') appendToDisplay('%');
    else if (key === 'Enter' || key === '=') calculate();
    else if (key === 'Backspace') deleteLast();
    else if (key === 'Escape') clearAll();
});