const gridElement = document.getElementById('bingo-grid');
const numberDisplay = document.getElementById('current-number');
const letterDisplay = document.getElementById('current-letter');
const resetBtn = document.getElementById('reset-btn');
const muteBtn = document.getElementById('mute-btn');

let isMuted = false;

function getBingoLetter(num) {
    if (num <= 15) return 'B';
    if (num <= 30) return 'I';
    if (num <= 45) return 'N';
    if (num <= 60) return 'G';
    return 'O';
}

function announceCall(letter, num) {
    if (isMuted || !('speechSynthesis' in window)) return;

    // Stop any previous announcement if clicking rapidly
    window.speechSynthesis.cancel();

    // Comma creates a clear natural pause between letter and number
    const utterance = new SpeechSynthesisUtterance(`${letter}, ${num}`);
    utterance.rate = 0.95; // Slightly slower for clear room announcements
    utterance.pitch = 1.0;

    window.speechSynthesis.speak(utterance);
}

function toggleMute() {
    isMuted = !isMuted;

    if (isMuted) {
        window.speechSynthesis.cancel();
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
            numberDisplay.textContent = '--';
            letterDisplay.textContent = 'READY';
        }
    }
}

function resetBoard() {
    if (confirm("Are you sure you want to clear the entire master board?")) {
        window.speechSynthesis.cancel();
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