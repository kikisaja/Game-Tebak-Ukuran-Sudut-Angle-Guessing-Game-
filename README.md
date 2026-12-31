# 📐 Angle Guessing Game (Game Tebak Ukuran Sudut)

Aplikasi permainan edukasi tebak sudut (*Angle Guessing Game*) berbasis JavaScript murni dan HTML5 Canvas untuk melatih estimasi visual sudut geometri, menghitung selisih derajat akurasi, serta sistem poin beruntun (*streak*).

---

## 🎯 Konsep Pembelajaran RPL / Pemrograman Web

1. **HTML5 Canvas 2D Graphics & Trigonometry:**
   Memanfaatkan fungsi trigonometri (`Math.cos` dan `Math.sin`) serta metode menggambar jalur busur (`ctx.arc`) untuk merender garis sudut secara dinamis berdasarkan sudut radian.
2. **Absolute Error Scoring Algorithm:**
   Menghitung selisih mutlak antara tebakan pengguna dengan nilai sudut target asli (`Math.abs`) guna menentukan besaran perolehan poin secara adil.
3. **Game State Management:**
   Mengatur siklus putaran ronde permainan, akumulasi skor total, status *streak*, dan kondisi akhir permainan (*game over / summary*).

---

## 📂 Struktur Folder Proyek

```text
├── index.html       # HUD skor, area canvas visualisasi sudut, input tebakan, & feedback
├── style.css        # Desain Neobrutalism pink-pop, grid HUD, & bayangan keras
└── script.js        # Logika rendering sudut canvas, kalkulasi selisih skor, & state ronde
