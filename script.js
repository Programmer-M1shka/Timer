
const tabs = document.querySelectorAll('.tab');
const contents = document.querySelectorAll('.content');

tabs.forEach(tab => {
    tab.addEventListener('click', () => {
        const targetTab = tab.getAttribute('data-tab');
        
        tabs.forEach(t => t.classList.remove('active'));
        contents.forEach(c => c.classList.remove('active'));
        
        tab.classList.add('active');
        document.getElementById(targetTab).classList.add('active');
    });
});

// წამზომი 
let stopwatchTime = 0;
let stopwatchInterval = null;
let stopwatchRunning = false;
let lapCounter = 1;

const stopwatchDisplay = document.getElementById('stopwatchDisplay');
const stopwatchStart = document.getElementById('stopwatchStart');
const stopwatchPause = document.getElementById('stopwatchPause');
const stopwatchReset = document.getElementById('stopwatchReset');
const stopwatchLap = document.getElementById('stopwatchLap');
const lapsList = document.getElementById('lapsList');

function formatStopwatchTime(ms) {
    const totalSeconds = Math.floor(ms / 1000);
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;
    const centiseconds = Math.floor((ms % 1000) / 10);
    
    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}.${centiseconds.toString().padStart(2, '0')}`;
}

function updateStopwatchDisplay() {
    stopwatchDisplay.textContent = formatStopwatchTime(stopwatchTime);
}

function startStopwatch() {
    if (!stopwatchRunning) {
        stopwatchRunning = true;
        const startTime = Date.now() - stopwatchTime;
        
        stopwatchInterval = setInterval(() => {
            stopwatchTime = Date.now() - startTime;
            updateStopwatchDisplay();
        }, 10);
        
        stopwatchStart.classList.add('hidden');
        stopwatchPause.classList.remove('hidden');
        stopwatchLap.classList.remove('hidden');
    }
}

function pauseStopwatch() {
    if (stopwatchRunning) {
        stopwatchRunning = false;
        clearInterval(stopwatchInterval);
        
        stopwatchStart.classList.remove('hidden');
        stopwatchPause.classList.add('hidden');
        stopwatchLap.classList.add('hidden');
    }
}

function resetStopwatch() {
    stopwatchRunning = false;
    clearInterval(stopwatchInterval);
    stopwatchTime = 0;
    lapCounter = 1;
    updateStopwatchDisplay();
    lapsList.innerHTML = '';
    
    stopwatchStart.classList.remove('hidden');
    stopwatchPause.classList.add('hidden');
    stopwatchLap.classList.add('hidden');
}

function addLap() {
    if (stopwatchRunning) {
        const lapItem = document.createElement('div');
        lapItem.className = 'lap-item';
        lapItem.innerHTML = `
            <span class="lap-number">წრე ${lapCounter}</span>
            <span class="lap-time">${formatStopwatchTime(stopwatchTime)}</span>
        `;
        lapsList.insertBefore(lapItem, lapsList.firstChild);
        lapCounter++;
    }
}

stopwatchStart.addEventListener('click', startStopwatch);
stopwatchPause.addEventListener('click', pauseStopwatch);
stopwatchReset.addEventListener('click', resetStopwatch);
stopwatchLap.addEventListener('click', addLap);

//  ტაიმერი
let timerTotalSeconds = 0;
let timerRemainingSeconds = 0;
let timerInterval = null;
let timerRunning = false;

const hoursInput = document.getElementById('hours');
const minutesInput = document.getElementById('minutes');
const secondsInput = document.getElementById('seconds');
const timerDisplay = document.getElementById('timerDisplay');
const timerStart = document.getElementById('timerStart');
const timerPause = document.getElementById('timerPause');
const timerReset = document.getElementById('timerReset');
const progressCircle = document.getElementById('progressCircle');
const timerSound = document.getElementById('timerSound');
const quickButtons = document.querySelectorAll('.quick-btn');

const circumference = 2 * Math.PI * 90;

function formatTimerTime(seconds) {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
}

function updateTimerDisplay() {
    timerDisplay.textContent = formatTimerTime(timerRemainingSeconds);
    updateProgressRing();
}

function updateProgressRing() {
    if (timerTotalSeconds > 0) {
        const progress = timerRemainingSeconds / timerTotalSeconds;
        const offset = circumference * (1 - progress);
        progressCircle.style.strokeDashoffset = offset;
    }
}

function getTimerInputValue() {
    const h = parseInt(hoursInput.value) || 0;
    const m = parseInt(minutesInput.value) || 0;
    const s = parseInt(secondsInput.value) || 0;
    return h * 3600 + m * 60 + s;
}

function setTimerInputs(seconds) {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    
    hoursInput.value = h;
    minutesInput.value = m;
    secondsInput.value = s;
}

function startTimer() {
    if (!timerRunning) {
        if (timerRemainingSeconds === 0) {
            timerTotalSeconds = getTimerInputValue();
            timerRemainingSeconds = timerTotalSeconds;
        }
        
        if (timerRemainingSeconds > 0) {
            timerRunning = true;
            
            timerInterval = setInterval(() => {
                timerRemainingSeconds--;
                updateTimerDisplay();
                
                if (timerRemainingSeconds <= 0) {
                    pauseTimer();
                    timerSound.play().catch(e => console.log('Sound play failed:', e));
                    
                
                    if (navigator.vibrate) {
                        navigator.vibrate([200, 100, 200]);
                    }
                    
                    alert('⏰ ტაიმერი დასრულდა!');
                }
            }, 1000);
            
            timerStart.classList.add('hidden');
            timerPause.classList.remove('hidden');
        }
    }
}

function pauseTimer() {
    if (timerRunning) {
        timerRunning = false;
        clearInterval(timerInterval);
        
        timerStart.classList.remove('hidden');
        timerPause.classList.add('hidden');
    }
}

function resetTimer() {
    timerRunning = false;
    clearInterval(timerInterval);
    timerRemainingSeconds = 0;
    timerTotalSeconds = 0;
    updateTimerDisplay();
    
    hoursInput.value = 0;
    minutesInput.value = 0;
    secondsInput.value = 0;
    
    timerStart.classList.remove('hidden');
    timerPause.classList.add('hidden');
}

timerStart.addEventListener('click', startTimer);
timerPause.addEventListener('click', pauseTimer);
timerReset.addEventListener('click', resetTimer);


quickButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        const seconds = parseInt(btn.getAttribute('data-time'));
        setTimerInputs(seconds);
        timerTotalSeconds = seconds;
        timerRemainingSeconds = seconds;
        updateTimerDisplay();
    });
});

// ინფუთების ვალიდაცია
[hoursInput, minutesInput, secondsInput].forEach(input => {
    input.addEventListener('input', () => {
        const max = parseInt(input.getAttribute('max'));
        const min = parseInt(input.getAttribute('min'));
        let value = parseInt(input.value) || 0;
        
        if (value > max) input.value = max;
        if (value < min) input.value = min;
    });
});

// ინიციალიზაცია
updateStopwatchDisplay();
updateTimerDisplay();