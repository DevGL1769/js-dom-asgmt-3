const button = document.querySelector('.btn.btn-primary');
const dispVal = document.getElementById('display-value');
dispVal.textContent = "";
let timerId = null;

button.addEventListener('click', () => {
    // 1. Read the current numbers from #from-value and #to-value
    const fromVal = Number(document.getElementById('from-value').value);
    const toVal = Number(document.getElementById('to-value').value);

    // 2. Keep a variable for the current count and show it right away in dispVal.textContent
    if(timerId == null){
        clearInterval(timerId);
        timerId = null;
    }

    // 3. Guard against invalid/non-counting cases (e.g., if current >= toVal)
    if(Number.isNaN(fromVal) || Number.isNaN(toVal) || fromVal>= toVal){
        dispVal.textContent = Number.isNaN(fromVal) ? '':fromVal;
        alert('Please input correct numeric values')
        return;
    }

    let currentVal = fromVal;
    dispVal.textContent = currentVal;

    timerId = setInterval(() => {
        currentVal++;
        dispVal.textContent = currentVal;
        if(currentVal>=toVal){
            clearInterval(timerId);
            timerId = null;
        }
    }, 1000);
});