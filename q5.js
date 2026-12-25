var hourIn = document.getElementById('hours-input')
var minIn = document.getElementById('minute-input')

var button = document.getElementById('second-converter')
var textOut = document.getElementById('text-convert')

let conValue = null;

button.addEventListener('click', () => {

    const hourRaw = hourIn.value.trim();
    const minsRaw = minIn.value.trim();
    
    if(hourRaw==="" || minsRaw === "") {
        textOut.textContent = "Please enter valid number";
        return;
    }

    const hours = Number(hourRaw);
    const mins = Number(minsRaw);

    if(Number.isNaN(hours) || Number.isNaN(mins) || hours<0 || mins<0){
        textOut.textContent = "Please enter valid number";
        return;
    }

    conValue = hourIn.value*3600 + minIn.value*60;
    textOut.textContent = `${conValue} seconds`
})