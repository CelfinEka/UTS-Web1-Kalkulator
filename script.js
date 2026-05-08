const display = document.getElementById('currentInput');
const prevDisplay = document.getElementById('prevAction');
const themeToggle = document.getElementById('themeToggle');
const modeLabel = document.getElementById('modeLabel');

// Dark Mode Logic
themeToggle.addEventListener('change', () => {
    document.body.classList.toggle('dark-theme');
    modeLabel.innerText = themeToggle.checked ? "Dark Mode" : "Light Mode";
});

let state = {
    current: '0',
    resetNext: false
};

function append(char) {
    if (state.current === '0' || state.resetNext) {
        state.current = char;
        state.resetNext = false;
    } else {
        state.current += char;
    }
    updateDisplay();
}

function clearAll() {
    state.current = '0';
    prevDisplay.innerText = '';
    updateDisplay();
}

function deleteLast() {
    state.current = state.current.slice(0, -1);
    if (state.current === '') state.current = '0';
    updateDisplay();
}

function calculate() {
    try {
        let expression = state.current.replace('×', '*').replace('÷', '/');
        if (!expression) return; // Validasi input tidak boleh kosong
        
        let result = eval(expression);
        prevDisplay.innerText = state.current + ' =';
        state.current = result.toString();
        state.resetNext = true;
        updateDisplay();
    } catch (e) {
        state.current = "Error";
        updateDisplay();
        setTimeout(clearAll, 1500);
    }
}

function updateDisplay() {
    display.innerText = state.current;
}