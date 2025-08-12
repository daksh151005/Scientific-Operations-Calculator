class CalculatorFrontend {
    constructor() {
        this.expression = '';
        this.history = [];
        this.init();
    }

    init() {
        this.bindEvents();
        this.loadHistory();
    }

    bindEvents() {
        document.querySelectorAll('.number-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.appendToExpression(e.target.textContent);
            });
        });

        document.querySelectorAll('.operator-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                let op = e.target.textContent;
                if (op === '×') {
                    op = '*';
                }
                this.appendToExpression(op);
            });
        });

        document.querySelectorAll('.function-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                let func = e.target.textContent;
                if (func === '!') {
                    func = 'fact';
                }
                this.appendFunction(func);
            });
        });

        document.querySelectorAll('.clear-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const btnText = e.target.textContent;
                if (btnText === 'C') {
                    this.clearAll();
                } else if (btnText === 'CE') {
                    this.clearEntry();
                }
            });
        });

        const equalsBtn = document.querySelector('.equals-btn');
        if (equalsBtn) {
            equalsBtn.addEventListener('click', () => {
                this.calculate();
            });
        }

        document.addEventListener('keydown', (e) => {
            this.handleKeyboard(e);
        });
    }

    appendToExpression(value) {
        this.expression += value;
        this.updateDisplay();
    }

    appendFunction(func) {
        switch (func) {
            case 'sin':
            case 'cos':
            case 'tan':
            case 'log':
            case 'ln':
            case 'sqrt':
                this.expression += func + '(';
                break;
            case 'square':
                this.expression += '^2';
                break;
            case 'cube':
                this.expression += '^3';
                break;
            case 'cbrt':
                this.expression += 'cbrt(';
                break;
            case 'fact':
                this.expression += 'fact(';
                break;
            default:
                this.expression += func;
        }
        this.updateDisplay();
    }

    updateDisplay() {
        document.getElementById('expression').value = this.expression;
    }

    clearAll() {
        this.expression = '';
        this.updateDisplay();
        this.hideError();
    }

    clearEntry() {
        this.expression = this.expression.slice(0, -1);
        this.updateDisplay();
    }

    calculate() {
        if (!this.expression.trim()) {
            this.showError('Please enter an expression');
            return;
        }

        try {
            // Simple JavaScript evaluation for basic operations
            let result = this.evaluateExpression(this.expression);
            this.addToHistory(this.expression, result);
            this.expression = result.toString();
            this.updateDisplay();
        } catch (error) {
            this.showError('Invalid expression: ' + error.message);
        }
    }

    evaluateExpression(expr) {
        // Replace mathematical functions
        expr = expr.replace(/sin\(/g, 'Math.sin(');
        expr = expr.replace(/cos\(/g, 'Math.cos(');
        expr = expr.replace(/tan\(/g, 'Math.tan(');
        expr = expr.replace(/log\(/g, 'Math.log10(');
        expr = expr.replace(/ln\(/g, 'Math.log(');
        expr = expr.replace(/sqrt\(/g, 'Math.sqrt(');
        expr = expr.replace(/abs\(/g, 'Math.abs(');
        expr = expr.replace(/exp\(/g, 'Math.exp(');
        expr = expr.replace(/floor\(/g, 'Math.floor(');
        expr = expr.replace(/ceil\(/g, 'Math.ceil(');
        expr = expr.replace(/\^/g, '**');

        // Handle factorial
        const factorialRegex = /fact\(([^)]+)\)/g;
        expr = expr.replace(factorialRegex, (match, num) => {
            return this.factorial(parseInt(num));
        });

        // Handle cube root
        expr = expr.replace(/cbrt\(/g, 'Math.cbrt(');

        // Evaluate the expression
        return Function('"use strict"; return (' + expr + ')')();
    }

    factorial(n) {
        if (n < 0) {
            throw new Error('Factorial of negative number');
        }
        if (n === 0 || n === 1) {
            return 1;
        }
        let result = 1;
        for (let i = 2; i <= n; i++) {
            result *= i;
        }
        return result;
    }

    addToHistory(expression, result) {
        this.history.unshift({
            expression: expression,
            result: result,
            timestamp: new Date().toLocaleString()
        });

        if (this.history.length > 10) {
            this.history.pop();
        }

        this.saveHistory();
        this.updateHistoryDisplay();
    }

    updateHistoryDisplay() {
        const historyList = document.getElementById('history-list');
        historyList.innerHTML = '';

        this.history.forEach(item => {
            const historyItem = document.createElement('div');
            historyItem.className = 'history-item';
            historyItem.innerHTML = `
                <div class="history-expression">${item.expression}</div>
                <div class="history-result">= ${item.result}</div>
            `;
            historyItem.addEventListener('click', () => {
                this.expression = item.expression;
                this.updateDisplay();
            });
            historyList.appendChild(historyItem);
        });
    }

    saveHistory() {
        localStorage.setItem('calculatorHistory', JSON.stringify(this.history));
    }

    loadHistory() {
        const saved = localStorage.getItem('calculatorHistory');
        if (saved) {
            this.history = JSON.parse(saved);
            this.updateHistoryDisplay();
        }
    }

    handleKeyboard(e) {
        if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') {
            return;
        }

        const key = e.key;

        if (key >= '0' && key <= '9' || key === '.') {
            this.appendToExpression(key);
        } else if (['+', '-', '*', '/', '%', '^', '(', ')'].includes(key)) {
            this.appendToExpression(key);
        } else if (key === 'Enter' || key === '=') {
            e.preventDefault();
            this.calculate();
        } else if (key === 'Backspace') {
            e.preventDefault();
            this.clearEntry();
        } else if (key === 'Escape') {
            e.preventDefault();
            this.clearAll();
        }
    }

    showError(message) {
        const errorDiv = document.getElementById('error-message');
        errorDiv.textContent = message;
        errorDiv.style.display = 'block';

        setTimeout(() => {
            this.hideError();
        }, 3000);
    }

    hideError() {
        document.getElementById('error-message').style.display = 'none';
    }
}

document.addEventListener('DOMContentLoaded', () => {
    new CalculatorFrontend();
});

if (typeof module !== 'undefined' && module.exports) {
    module.exports = CalculatorFrontend;
}
