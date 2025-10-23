let btnY = document.getElementById("btn-y");
let btnN = document.getElementById("btn-n");
const btnNSpacer = document.getElementById("btn-n-spacer");
const gifContainer = document.getElementById("gif-container");
const heartLoader = document.getElementById("heartLoader");
const resultContainer = document.getElementById("resultContainer");
const gifResult = document.getElementById("gifResult");

function initializeButtonPosition() {
    const rect = btnNSpacer.getBoundingClientRect();
    
    btnN.style.left = `${rect.left}px`;
    btnN.style.top = `${rect.top}px`;
}

document.addEventListener('DOMContentLoaded', initializeButtonPosition); 

window.addEventListener('resize', initializeButtonPosition); 

btnN.addEventListener("click", function(){
    
    const viewportWidth = window.innerWidth;
    const viewportHeight = window.innerHeight;

    const btnWidth = btnN.offsetWidth;
    const btnHeight = btnN.offsetHeight;

    const maxX = viewportWidth - btnWidth; 
    const maxY = viewportHeight - btnHeight; 

    const newX = Math.floor(Math.random() * maxX);
    const newY = Math.floor(Math.random() * maxY);

    btnN.style.left = `${newX}px`;
    btnN.style.top = `${newY}px`;
});

btnY.addEventListener("click", () => {
    
    gifContainer.style.display = "none";
    btnN.style.display = "none";
    

    heartLoader.style.display = "flex";

    const timeoutId = setTimeout(() => {
        heartLoader.style.display = "none";
        resultContainer.style.display = "inherit";
    }, 3000);
});