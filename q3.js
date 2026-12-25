const bodyBg = document.body;
const inputTheme = document.getElementById('theme-input');

const lightBg = 'url("q3 assets/light.png")';
const darkBg = 'url("q3 assets/dark.png")';

bodyBg.style.backgroundImage = lightBg;
bodyBg.style.backgroundSize = 'cover'

document.addEventListener('keydown',(event) => {
    if(event.key === "Enter"){
        const chosenTheme = inputTheme.value.trim().toLowerCase();
        if(chosenTheme === 'light'){
            bodyBg.style.backgroundImage = lightBg;
        } else if(chosenTheme === 'dark') {
            bodyBg.style.backgroundImage = darkBg;
        } else {
            alert('Please enter correct theme!')
        }
    }
})
