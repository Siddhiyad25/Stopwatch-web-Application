let minutes = 0;
let seconds = 0;
let milliseconds = 0;

let interval = null;
let running = false;

const minutesEl = document.getElementById('minutes');
const secondsEl = document.getElementById('seconds');
const millisecondsEl = document.getElementById('milliseconds');
const lapsEl = document.getElementById('laps');

const startBtn = document.getElementById('start');
const pauseBtn = document.getElementById('pause');
const resetBtn = document.getElementById('reset');
const lapBtn = document.getElementById('lap');

function updateDisplay() {
  minutesEl.textContent = minutes < 10 ? '0' + minutes : minutes;
  secondsEl.textContent = seconds < 10 ? '0' + seconds : seconds;
  millisecondsEl.textContent = milliseconds < 10 ? '0' + milliseconds : milliseconds;
}

function startStopwatch() {
  if (!running) {
    running = true;
    interval = setInterval(() => {
      milliseconds++;
      if (milliseconds >= 100) {
        milliseconds = 0;
        seconds++;
      }
      if (seconds >= 60) {
        seconds = 0;
        minutes++;
      }
      updateDisplay();
    }, 10);
  }
}

function pauseStopwatch() {
  running = false;
  clearInterval(interval);
}

function resetStopwatch() {
  running = false;
  clearInterval(interval);
  minutes = 0;
  seconds = 0;
  milliseconds = 0;
  lapsEl.innerHTML = '';
  updateDisplay();
}

function lapTime() {
  if (running) {
    const lap = document.createElement('li');
    lap.textContent = `${minutes < 10 ? '0' + minutes : minutes}:` +
                      `${seconds < 10 ? '0' + seconds : seconds}:` +
                      `${milliseconds < 10 ? '0' + milliseconds : milliseconds}`;
    lapsEl.appendChild(lap);
  }
}

startBtn.addEventListener('click', startStopwatch);
pauseBtn.addEventListener('click', pauseStopwatch);
resetBtn.addEventListener('click', resetStopwatch);
lapBtn.addEventListener('click', lapTime);
