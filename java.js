const resultInput = document.getElementById('result');

function appendValue(value) {
    resultInput.value += value;
}

function clearDisplay() {
    resultInput.value = '';
}

function deleteLast() {
    resultInput.value = resultInput.value.slice(0, -1);
}

function calculate() {
    try {
        // eval handles the basic string math (e.g., "2+5*3")
        if (resultInput.value !== '') {
            resultInput.value = eval(resultInput.value);
        }
    } catch (error) {
        resultInput.value = 'Error';
    }
}


