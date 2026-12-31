// --- AMBIL ELEMEN DOM ---
const canvas = document.getElementById("angle-canvas");
const ctx = canvas.getContext("2d");
const valScore = document.getElementById("val-score");
const valRound = document.getElementById("val-round");
const valStreak = document.getElementById("val-streak");
const inputGuess = document.getElementById("input-guess");
const btnSubmit = document.getElementById("btn-submit");
const guessSection = document.getElementById("guess-section");
const feedbackBox = document.getElementById("feedback-box");
const fbTitle = document.getElementById("fb-title");
const fbDesc = document.getElementById("fb-desc");
const btnNext = document.getElementById("btn-next");

// Variabel Game State
let currentAngle = 0;
let score = 0;
let round = 1;
const maxRounds = 5;
let streak = 0;

// Titik Pusat Vertex Sudut pada Canvas
const vertexX = 180;
const vertexY = 160;
const rayLength = 110;

// --- 1. GENERATE SUDUT ACAK & RENDER CANVAS ---
function initNewRound() {
    inputGuess.value = "";
    feedbackBox.classList.add("hidden");
    guessSection.style.display = "grid";

    // Acak sudut antara 15° sampai 165°
    currentAngle = Math.floor(Math.random() * 151) + 15;

    drawAngle(currentAngle);
    valRound.textContent = `${round} / ${maxRounds}`;
}

// --- 2. FUNGSI MENGGAMBAR SUDUT DENGAN CANVAS 2D ---
function drawAngle(angleDeg) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Konversi sudut ke radian (lawan arah jarum jam ke atas)
    const angleRad = -angleDeg * (Math.PI / 180);

    // Garis Dasar (Horizontal ke kanan, 0 derajat)
    ctx.beginPath();
    ctx.moveTo(vertexX, vertexY);
    ctx.lineTo(vertexX + rayLength, vertexY);
    ctx.strokeStyle = "#0f172a";
    ctx.lineWidth = 4;
    ctx.lineCap = "round";
    ctx.stroke();

    // Garis Kedua (Miring sesuai sudut acak)
    const x2 = vertexX + rayLength * Math.cos(angleRad);
    const y2 = vertexY + rayLength * Math.sin(angleRad);

    ctx.beginPath();
    ctx.moveTo(vertexX, vertexY);
    ctx.lineTo(x2, y2);
    ctx.strokeStyle = "#0284c7";
    ctx.lineWidth = 4;
    ctx.lineCap = "round";
    ctx.stroke();

    // Busur Sudut (Arc Indicator)
    ctx.beginPath();
    ctx.arc(vertexX, vertexY, 35, 0, angleRad, true);
    ctx.strokeStyle = "#f43f5e";
    ctx.lineWidth = 3;
    ctx.stroke();

    // Titik Pusat Sudut (Vertex Circle)
    ctx.beginPath();
    ctx.arc(vertexX, vertexY, 6, 0, 2 * Math.PI);
    ctx.fillStyle = "#0f172a";
    ctx.fill();
}

// --- 3. PROSES TEBAKAN PEMAIN ---
function submitGuess() {
    const guessVal = inputGuess.value.trim();
    if (guessVal === "") return;

    const userGuess = parseInt(guessVal);
    const difference = Math.abs(userGuess - currentAngle);

    // Hitung poin berdasarkan selisih (maksimal 100 poin per ronde)
    let roundPoints = Math.max(0, 100 - (difference * 3));
    score += roundPoints;

    if (difference <= 3) {
        streak++;
        fbTitle.textContent = "Sempurna! 🎯 (+ Bonus Streak)";
        score += 20; // Bonus poin
    } else if (difference <= 10) {
        streak++;
        fbTitle.textContent = "Hampir Tepat! 🔥";
    } else {
        streak = 0;
        fbTitle.textContent = "Kurang Tepat 😅";
    }

    valScore.textContent = score;
    valStreak.textContent = `${streak}🔥`;

    fbDesc.textContent = `Sudut Asli: ${currentAngle}° | Tebakanmu: ${userGuess}° (Selisih: ${difference}°)`;

    // Sembunyikan input, tampilkan feedback
    guessSection.style.display = "none";
    feedbackBox.classList.remove("hidden");
}

// --- 4. LANJUT KE RONDE BERIKUTNYA ATAU SELESAI ---
function nextRound() {
    round++;
    if (round > maxRounds) {
        // Game Selesai
        guessSection.style.display = "none";
        feedbackBox.innerHTML = `
            <div class="feedback-info">
                <strong>Permainan Selesai! 🏆</strong>
                <p>Skor Akhir Kamu: <strong>${score} Poin</strong></p>
            </div>
            <button type="button" class="btn-next" onclick="restartGame()">🔄 Main Lagi</button>
        `;
        feedbackBox.classList.remove("hidden");
    } else {
        initNewRound();
    }
}

// --- RESTART GAME ---
window.restartGame = function() {
    score = 0;
    round = 1;
    streak = 0;
    valScore.textContent = score;
    valStreak.textContent = `${streak}🔥`;
    
    // Kembalikan tombol HTML feedback seperti semula jika direstart
    feedbackBox.innerHTML = `
        <div class="feedback-info">
            <strong id="fb-title">Hebat!</strong>
            <p id="fb-desc">Sudut asli: 90° | Selisih: 0°</p>
        </div>
        <button type="button" id="btn-next" class="btn-next" onclick="nextRound()">Lanjut Ronde ➡️</button>
    `;
    
    initNewRound();
};

// --- EVENT LISTENERS ---
btnSubmit.addEventListener("click", submitGuess);
btnNext.addEventListener("click", nextRound);

inputGuess.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
        submitGuess();
    }
});

// Inisialisasi awal ronde pertama
initNewRound();
