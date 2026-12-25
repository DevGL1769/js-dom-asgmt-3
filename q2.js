const buttons = document.querySelector('.timer-box-container');
const dispText = document.querySelector('.counter-timer');
let intervalId = null;

dispText.textContent="";

buttons.addEventListener('click', (event) => {
    const btn = event.target.closest('button');
    if(!btn) return;

    let seconds = 0;

    if(btn.textContent.includes("20")){
        seconds = 20;
    } else if (btn.textContent.includes("30")){
        seconds = 30;
    } else if(btn.textContent.includes("40")) {
        seconds = 40;
    } else {
        seconds = 60;
    }

    clearInterval(intervalId);
    dispText.textContent = `${seconds} seconds left`;

    intervalId = setInterval(() => {
        seconds--;
        if(seconds<=0){
            clearInterval(intervalId);
            dispText.textContent = 'Your moment is complete';
            return;
        }
        dispText.textContent = `${seconds} seconds left`;
    }, 1000);
});