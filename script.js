let time = 10;
const display = document.getElementById("countdown");

const countdown = setInterval(() => {
    display.textContent = time;
    time--;

    if (time < 0) {
        clearInterval(countdown);
        display.textContent = "DONE!";
        display.style.animation = "none";
    }
}, 1000);
