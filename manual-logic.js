const gridElement = document.getElementById('bingo-grid');
const numberDisplay = document.getElementById('current-number');
const letterDisplay = document.getElementById('current-letter');
const resetBtn = document.getElementById('reset-btn');
const muteBtn = document.getElementById('mute-btn');

let isMuted = false;
let repeatTimeout = null;

function getBingoLetter(num) {
    if (num <= 15) return 'B';
    if (num <= 30) return 'I';
    if (num <= 45) return 'N';
    if (num <= 60) return 'G';
    return 'O';
}

function stopAnnouncements() {
    clearTimeout(repeatTimeout);
    repeatTimeout = null;
    if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
    }
}

function createUtterance(letter, num) {
    const utterance = new SpeechSynthesisUtterance(`${letter}, ${num}`);
    utterance.rate = 0.95; // Slightly slower for clear room announcements
    utterance.pitch = 1.0;
    return utterance;
}

function announceCall(letter, num) {
    if (isMuted || !('speechSynthesis' in window)) return;

    // Stop any current speech or queued repeat
    stopAnnouncements();

    const firstUtterance = createUtterance(letter, num);

    // Wait 2 seconds after the first announcement ends, then repeat once
    firstUtterance.onend = () => {
        if (isMuted) return;
        repeatTimeout = setTimeout(() => {
            if (!isMuted) {
                window.speechSynthesis.speak(createUtterance(letter, num));
            }
            repeatTimeout = null;
        }, 2000);
    };

    window.speechSynthesis.speak(firstUtterance);
}

function toggleMute() {
    isMuted = !isMuted;

    if (isMuted) {
        stopAnnouncements();
        muteBtn.textContent = 'Sound: MUTED';
        muteBtn.classList.add('muted');
    } else {
        muteBtn.textContent = 'Sound: ON';
        muteBtn.classList.remove('muted');
    }
}

function createInteractiveGrid() {
    gridElement.innerHTML = '';
    const letters = ['B', 'I', 'N', 'G', 'O'];

    for (let i = 1; i <= 75; i++) {
        // Insert B, I, N, G, O at the start of each 15-number row
        if ((i - 1) % 15 === 0) {
            const header = document.createElement('div');
            header.className = 'row-header';
            header.textContent = letters[(i - 1) / 15];
            gridElement.appendChild(header);
        }

        const div = document.createElement('div');
        div.className = 'cell';
        div.textContent = i;
        div.addEventListener('click', () => toggleNumber(i, div));
        gridElement.appendChild(div);
    }
}

function toggleNumber(num, element) {
    const isAlreadyCalled = element.classList.contains('called');

    if (!isAlreadyCalled) {
        const letter = getBingoLetter(num);
        element.classList.add('called');
        letterDisplay.textContent = letter;
        numberDisplay.textContent = num;
        announceCall(letter, num);
    } else {
        element.classList.remove('called');
        if (numberDisplay.textContent == num) {
            stopAnnouncements();
            numberDisplay.textContent = '--';
            letterDisplay.textContent = 'READY';
        }
    }
}

function resetBoard() {
    if (confirm("Are you sure you want to clear the entire master board?")) {
        stopAnnouncements();
        const cells = document.querySelectorAll('.cell');
        cells.forEach(cell => cell.classList.remove('called'));
        numberDisplay.textContent = '--';
        letterDisplay.textContent = 'READY';
    }
}

muteBtn.addEventListener('click', toggleMute);
resetBtn.addEventListener('click', resetBoard);

// Initialize
createInteractiveGrid();