
const releaseTime = new Date(2026, 11, 18).getTime(); // December 18, 2026

const daysEl = document.getElementById('days');
const hoursEl = document.getElementById('hours');
const minutesEl = document.getElementById('minutes');
const secondsEl = document.getElementById('seconds');
const noteEL = document.getElementById('countdown-note');

function twoDigits(num) {
    return String(num).padStart(2, '0');
}

function updateCountdown() {
    const msleft = releaseTime - Date.now();

    if (msleft <= 0) {
        daysEl.textContent = '00';
        hoursEl.textContent = '00';
        minutesEl.textContent = '00';
        secondsEl.textContent = '00';
        noteEL.textContent = 'The release has arrived!';
        clearInterval(timer);
        return;
    }
    const totalSeconds = Math.floor(msleft / 1000);
    daysEl.textContent = twoDigits(Math.floor(totalSeconds / 86400));
    hoursEl.textContent = twoDigits(Math.floor((totalSeconds % 86400) / 3600));
    minutesEl.textContent = twoDigits(Math.floor((totalSeconds % 3600) / 60));
    secondsEl.textContent = twoDigits(totalSeconds % 60);
}

const timer = setInterval(updateCountdown, 1000);
updateCountdown(); 
