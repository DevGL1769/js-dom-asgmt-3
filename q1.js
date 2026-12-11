const button = document.querySelector('.btn.btn-primary');
const dispVal = document.getElementById('display-value');
dispVal.textContent = "";

button.addEventListener('click', () => {
    let fromVal = Number(document.getElementById('from-value').value);
    let toVal = Number(document.getElementById('to-value').value);
    dispVal.textContent = fromVal;

    while(fromVal<=toVal){
        dispVal.textContent = fromVal;
        fromVal++;
    } 
})

button.addEventListener('click', () => {
    // 1. Read the current numbers from #from-value and #to-value
    // 2. Keep a variable for the current count and show it right away in dispVal.textContent
    // 3. Guard against invalid/non-counting cases (e.g., if current >= toVal)

    // 4. Start a setInterval (say every 200ms):
    //    - Increase the current count by 1
    //    - Update dispVal.textContent
    //    - Stop the interval with clearInterval(timerId) once it reaches toVal
});