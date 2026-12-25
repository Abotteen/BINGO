const previewCard = document.getElementById('preview-card');
const patternSelect = document.getElementById('pattern-select');
let patternInterval = null;

const PATTERNS = {
    'any-bingo': [
        [0,1,2,3,4], [5,6,7,8,9], [10,11,12,13,14], [15,16,17,18,19], [20,21,22,23,24],
        [0,5,10,15,20], [1,6,11,16,21], [2,7,12,17,22], [3,8,13,18,23], [4,9,14,19,24],
        [0,6,12,18,24], [4,8,12,16,20]
    ],
    'pattern-n': [
        [0,5,10,15,20, 6,12,18, 4,9,14,19,24],
        [0,1,2,3,4, 8,12,16, 20,21,22,23,24]
    ],
    'pattern-t': [
        [0,1,2,3,4, 2,7,12,17,22],
        [4,9,14,19,24, 10,11,12,13,14],
        [20,21,22,23,24, 2,7,12,17,22],
        [0,5,10,15,20, 10,11,12,13,14]
    ],
    'pattern-l': [
        [0,5,10,15,20, 21,22,23,24],
        [0,1,2,3,4, 9,14,19,24],
        [4,9,14,19,24, 23,22,21,20],
        [0,1,2,3,4, 5,10,15,20]
    ],
    'picture-frame': [[0,1,2,3,4, 5,9, 10,14, 15,19, 20,21,22,23,24]],
    'full-house': [[...Array(25).keys()]],
    'large-x': [[0,6,12,18,24, 4,8,16,20]],
    'postage-stamp': [[0,1,5,6], [3,4,8,9], [15,16,20,21], [18,19,23,24]],
    'double-postage-stamp': [
        [0,1,5,6, 3,4,8,9],       // Top-Left & Top-Right
        [0,1,5,6, 15,16,20,21],   // Top-Left & Bottom-Left
        [0,1,5,6, 18,19,23,24],   // Top-Left & Bottom-Right
        [3,4,8,9, 15,16,20,21],   // Top-Right & Bottom-Left
        [3,4,8,9, 18,19,23,24],   // Top-Right & Bottom-Right
        [15,16,20,21, 18,19,23,24] // Bottom-Left & Bottom-Right
    ],
    'b-and-o': [[0,5,10,15,20, 4,9,14,19,24]] // B column & O column
};

function createPreviewCard() {
    previewCard.innerHTML = '';
    ['B','I','N','G','O'].forEach(l => {
        const h = document.createElement('div');
        h.className = 'p-header'; h.textContent = l;
        previewCard.appendChild(h);
    });
    for (let i = 0; i < 25; i++) {
        const div = document.createElement('div');
        div.className = 'p-cell'; div.setAttribute('data-index', i);
        if (i === 12) { div.classList.add('free-space'); div.textContent = '★'; }
        previewCard.appendChild(div);
    }
}

function highlightPattern(indices) {
    const cells = previewCard.querySelectorAll('.p-cell');
    cells.forEach(c => c.classList.remove('active'));
    indices.forEach(idx => {
        const target = previewCard.querySelector(`.p-cell[data-index="${idx}"]`);
        if (target) target.classList.add('active');
    });
}

patternSelect.addEventListener('change', (e) => {
    clearInterval(patternInterval);
    const variations = PATTERNS[e.target.value];
    if (!variations) { highlightPattern([]); return; }
    let cur = 0;
    highlightPattern(variations[cur]);
    if (variations.length > 1) {
        patternInterval = setInterval(() => {
            cur = (cur + 1) % variations.length;
            highlightPattern(variations[cur]);
        }, 1200);
    }
});
createPreviewCard();