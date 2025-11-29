function calculate() {
    const num1 = parseFloat(document.getElementById('num1').value);
    let result = 0;

    if (num1 >= 0 && num1 <= 100) {
        result = num1 * 5;
    }
    else if (num1 >= 101 && num1 <= 200) {
        result = (100 * 5) + ((num1 - 100) * 7);
    }
    else if (num1 >= 201) {
        result = (100 * 5) + (100 * 7) + ((num1 - 200) * 10);
    }

    document.getElementById('result').textContent = `AMOUNT: ${result}`;
}
