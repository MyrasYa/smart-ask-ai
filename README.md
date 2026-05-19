# 🚀 Smart Ask - Platform Tanya Jawab AI Cerdas

**Smart Ask** adalah aplikasi web chat AI *full-stack* yang memungkinkan Anda berinteraksi dengan model bahasa besar (LLM) terkemuka, yaitu **Granite 3.3-8B** (melalui Replicate) dan **Llama 3.3-70B** (melalui Groq). Aplikasi ini dirancang untuk memberikan jawaban instan dan akurat dengan antarmuka yang bersih, responsif, dan mendukung *streaming* untuk pengalaman pengguna yang mulus dan dinamis.

## ✨ Fitur Utama

*   **Pilihan Model AI Fleksibel:** Pengguna dapat dengan mudah beralih antara model AI Granite (dari platform Replicate) dan Llama 3 (dari platform Groq) melalui *dropdown* di antarmuka chat. Ini memungkinkan fleksibilitas dalam memilih model sesuai kebutuhan atau preferensi.
*   **Respons Streaming Real-time:** Nikmati pengalaman chat yang responsif di mana jawaban AI muncul secara bertahap saat model memproses permintaan. Ini mengurangi waktu tunggu dan membuat interaksi terasa lebih instan dan alami.
*   **Antarmuka Pengguna Intuitif & Bersih:** Desain aplikasi minimalis yang berfokus pada kemudahan penggunaan. Tata letak yang rapi memastikan pengalaman yang menyenangkan tanpa distraksi.
*   **Dukungan Markdown & Penyorotan Kode:** Respons dari AI diformat dengan indah menggunakan Markdown, termasuk dukungan penuh untuk blok kode yang disorot (*syntax highlighting*). Sangat berguna untuk mendapatkan penjelasan teknis atau potongan kode yang mudah dibaca.
*   **Tombol Salin Jawaban:** Setiap respons AI dilengkapi dengan tombol "Salin" yang praktis, memungkinkan pengguna untuk menyalin seluruh jawaban ke *clipboard* mereka dengan satu klik.
*   **Desain Responsif Penuh:** Aplikasi ini dioptimalkan untuk berbagai ukuran layar, memastikan tampilan dan fungsionalitas yang optimal baik di desktop, tablet, maupun perangkat seluler.
*   **Estetika Modern:** Penggunaan *font* elegan (Space Grotesk & Source Sans 3), latar belakang berpadu dengan efek *overlay* lembut (*glassmorphism*), dan animasi *slide-in* memberikan tampilan profesional serta menarik secara visual.

## 🛠️ Teknologi yang Digunakan

Proyek Smart Ask dibangun dengan kombinasi teknologi modern untuk *backend* dan *frontend*:

**Backend (Node.js/Express.js):**
*   **Node.js (v18+):** Lingkungan *runtime* JavaScript untuk membangun server.
*   **Express.js:** *Framework* web minimalis dan fleksibel untuk Node.js, digunakan untuk mengelola rute API dan menyajikan file statis.
*   **dotenv:** Untuk memuat variabel lingkungan dari file `.env` secara aman.
*   **cors:** *Middleware* Express.js untuk mengizinkan permintaan lintas domain.
*   **replicate SDK:** Pustaka resmi untuk berinteraksi dengan Replicate API (digunakan untuk model Granite).
*   **Fetch API (Native):** Digunakan untuk melakukan permintaan HTTP secara langsung ke Groq API tanpa *library* eksternal.

**Frontend (HTML/CSS/JavaScript):**
*   **HTML5 & CSS3:** Struktur dasar halaman web dengan kustomisasi tingkat lanjut.
*   **Tailwind CSS:** *Framework* CSS utilitas-pertama untuk pembuatan desain responsif dengan cepat.
*   **JavaScript Vanilla:** Logika interaktif di sisi klien (seperti penanganan *Server-Sent Events*).
*   **Marked.js & Highlight.js:** Pustaka untuk mengonversi teks Markdown menjadi HTML berserta penyorotan sintaksis kode di dalam blok teks.

## 🚀 Instalasi & Setup (Lokal)

Ikuti langkah-langkah di bawah ini untuk menjalankan proyek Smart Ask di lingkungan pengembangan lokal Anda.

### 1. Kloning Repositori
Jika Anda belum mengkloning repositori ini, jalankan perintah berikut di terminal Anda:

```bash
git clone https://github.com/MyrasYa/smart-ask.git 
cd smart-ask
```

### 2. Instal Dependensi
Pastikan Anda memiliki **Node.js** (versi 18 atau lebih baru) dan **npm** terinstal di sistem Anda. Kemudian, instal semua dependensi proyek:

```bash
npm install
```

### 3. Konfigurasi Variabel Lingkungan (.env)
Ini adalah langkah **KRUSIAL** untuk keamanan dan fungsionalitas aplikasi Anda.

1. Buat file baru bernama `.env` di direktori *root* proyek Anda (sejajar dengan `server.js` dan `package.json`).
2. Buka file `.env` tersebut dan tambahkan konfigurasi API Anda:

```env
# Kunci API Replicate (untuk model Granite)
REPLICATE_API_TOKEN="kunci_api_replicate_anda_di_sini"

# Kunci API Groq (untuk model Llama 3)
GROQ_API_KEY="kunci_api_groq_anda_di_sini"

# Konfigurasi mode demo (opsional)
# Atur ke 'true' untuk mengaktifkan batas prompt demo.
IS_DEMO=true
# Jumlah maksimum prompt dalam mode demo.
MAX_PROMPTS=10
```

*   Ganti `"kunci_api_replicate_anda_di_sini"` dengan kunci API Replicate Anda yang sebenarnya (dapatkan di replicate.com/account).
*   Ganti `"kunci_api_groq_anda_di_sini"` dengan kunci API Groq Anda (dapatkan di console.groq.com/keys).

> **⚠️ PENTING:** Jangan pernah mengunggah file `.env` Anda ke repositori GitHub publik! File `.gitignore` seharusnya sudah dikonfigurasi untuk mengabaikannya.

## 🏃 Menjalankan Aplikasi

Setelah *setup* selesai, Anda bisa menjalankan aplikasi:

**Mode Pengembangan (dengan Hot-Reloading):**
Gunakan skrip `dev` untuk secara otomatis me-*restart* server saat ada perubahan kode:
```bash
npm run dev
```

**Mode Produksi:**
Untuk menjalankan aplikasi secara reguler:
```bash
npm start
```

Setelah server berjalan, buka *browser* web Anda dan navigasikan ke `http://localhost:3001`. Anda akan melihat halaman beranda Smart Ask. Klik **"Mulai Chat Sekarang"** untuk berinteraksi dengan AI.

## 📂 Struktur Proyek

```text
smart-ask/
├── public/               # File frontend statis (HTML, CSS, JS, Asset)
│   ├── index.html        # Halaman Beranda Utama
│   ├── chat.html         # Halaman antarmuka Chat AI
│   ├── style.css         # Gaya CSS kustom dan integrasi Tailwind
│   └── script.js         # Logika interaksi frontend dan streaming AI
├── server.js             # Logika server Node.js & integrasi Replicate/Groq
├── package.json          # Konfigurasi proyek dan dependensi
├── .env                  # Variabel lingkungan rahasia (TIDAK DIUNGGAH KE GIT)
└── .gitignore            # Daftar file yang tidak akan dipantau oleh Git
```

## ⚠️ Penggunaan API & Penagihan (Billing)

*   **Layanan Berbasis Tagihan:** Replicate dan Groq menggunakan skema berbayar per-penggunaan (*pay-per-use*). Penggunaan terus-menerus akan menyita batas limit *token* atau komputasi API Anda.
*   **Pengamanan Billing Otomatis:** Kode *backend* dilengkapi blokir bawaan dan *error-handling* saat kunci API ditolak (seperti error *402 Payment Required* atau *429 Too Many Requests*).
*   **Saran:** Kami menyarankan Anda memantau penggunaan secara aktif di *dashboard* platform masing-masing.

## ☁️ Panduan Deploy ke Render

1. Pastikan Anda telah mengunggah semua kode ke **GitHub** (tanpa menyertakan `.env` dan folder `node_modules`).
2. Buat akun di **Render.com**.
3. Di dashboard Render, buat **New Web Service** dan hubungkan dengan repositori `smart-ask` milik Anda.
4. Konfigurasi build:
   * **Build Command:** `npm install`
   * **Start Command:** `npm start`
5. Navigasi ke bagian **Environment Variables** lalu tambahkan variabel berikut satu-persatu berserta nilai tokennya:
   * `REPLICATE_API_TOKEN`
   * `GROQ_API_KEY`
   * `IS_DEMO`
   * `MAX_PROMPTS`
6. Pilih spesifikasi *Free* kemudian klik tombol **Deploy**. Setelah selesai, URL publik web chat Anda sudah aktif!

## 📄 Lisensi
Proyek ini didistribusikan di bawah lisensi **ISC**.