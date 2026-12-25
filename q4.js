const dispText = document.getElementById('key-code');
const inputBox = document.getElementById('input-box');

let lastCode = '';

function renderASCode(){
    const codes = [];

    for(let i=0;i<inputBox.value.length;i++){
        codes.push(inputBox.value.charCodeAt(i));
    }

    const nextChar = codes.join('<br>');

    if(nextChar !== lastCode){
        dispText.innerHTML = nextChar;
        lastCode = nextChar;
    }
}

inputBox.addEventListener('input', renderASCode)

const intervalId = setInterval(renderASCode, 150);