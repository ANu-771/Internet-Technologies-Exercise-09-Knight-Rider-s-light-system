const fills = document.querySelectorAll('.light-fill');
const startBtn = document.getElementById('btnStart');
const stopBtn = document.getElementById('btnStop');
const audio = document.getElementById('themeAudio');

const tail = [1, 0.8, 0.6, 0.4, 0.2];
let head = 0;
let direction = 1;
let intervalId = null;

audio.addEventListener("ended", () => {
    audio.currentTime = 0;
    audio.play();
});

function scanLights() {
    fills.forEach(fill => fill.style.opacity = 0);

    for (let i = 0; i < fills.length; i++) {
        let distance = (head - i) * direction;
        if (distance >= 0 && distance < tail.length) {
            fills[i].style.opacity = tail[distance];
        }
    }

    head += direction;
    if (head === fills.length - 1 || head === 0) {
        direction *= -1;
    }
}

startBtn.addEventListener('click', () => {
    intervalId = setInterval(scanLights, 100);
    audio.play();

    startBtn.disabled = true;
    stopBtn.disabled = false;
});

stopBtn.disabled = true;
stopBtn.addEventListener('click', () => {
    clearInterval(intervalId);
    audio.pause();

    startBtn.disabled = false;
    stopBtn.disabled = true;
});