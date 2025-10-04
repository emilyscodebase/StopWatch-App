const display = document.querySelector('.display');
const startBtn = document.querySelector('.start-btn');
const stopBtn = document.querySelector('.stop-btn');
const resetBtn = document.querySelector('.reset-btn');

let startTime = 0;
let elapsedTime = 0;
let timerInterval = 0;

function startTimer() {
    startTime = Date.now() - elapsedTime;
    timerInterval = setInterval(updateTimer, 10);
}

function stopTimer() {
    clearInterval(timerInterval);
    elapsedTime = Date.now() - startTime;
}

function resetTimer() {
    clearInterval(timerInterval);
    startTime = 0;
    elapsedTime = 0;
    updatedisplay();
}

function updateTimer() {
    elapsedTime = Date.now() - startTime;
    updatedisplay();
}

function updatedisplay() {
    const time = new Date(elapsedTime);
    const minutes = time.getMinutes().toString().padStart(2, '0');
    const seconds  = time.getSeconds().toString().padStart(2, '0');
    const milliseconds = Math.floor(time.getMilliseconds() / 10).toString().padStart(2, '0');
    display.textContent = `${minutes}:${seconds}:${milliseconds}`;
}

startBtn.addEventListener('click', startTimer);
stopBtn.addEventListener('click', stopTimer);
resetBtn.addEventListener('click', resetTimer);