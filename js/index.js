const numOneInput = document.getElementById('numOne');
const numTwoInput = document.getElementById('numTwo');
const calcButton = document.getElementById('calcBtn');

const addRes = document.getElementById('addRes');
const subRes = document.getElementById('subRes');
const mulRes = document.getElementById('mulRes');
const divRes = document.getElementById('divRes');

function performMath() {

    let numOne = Number(numOneInput.value);
    let numTwo = Number(numTwoInput.value);

    let addition = numOne + numTwo;
    let subtraction = numOne - numTwo;
    let multiplication = numOne * numTwo;

    let division = numTwo === 0 ? "Cannot divide by 0" : (numOne / numTwo);

    addRes.textContent = addition;
    subRes.textContent = subtraction;
    mulRes.textContent = multiplication;
    divRes.textContent = division;
}

calcButton.addEventListener('click', performMath);