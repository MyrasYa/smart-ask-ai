🚀 Smart Ask - Asisten AI Cerdas Anda
Smart Ask adalah aplikasi web chat AI full-stack yang memungkinkan Anda berinteraksi dengan model bahasa besar (LLM) terkemuka, yaitu Granite (melalui Replicate) dan Llama 3 (melalui Groq). Aplikasi ini dirancang untuk memberikan jawaban instan dan akurat dengan antarmuka yang bersih, responsif, dan mendukung streaming untuk pengalaman pengguna yang mulus dan dinamis.

✨ Fitur Utama
Pilihan Model AI Fleksibel: Pengguna dapat dengan mudah beralih antara model AI Granite (dari platform Replicate) dan Llama 3 (dari platform Groq) melalui dropdown di antarmuka chat. Ini memungkinkan fleksibilitas dalam memilih model sesuai kebutuhan atau preferensi.

Respons Streaming Real-time: Nikmati pengalaman chat yang responsif di mana jawaban AI muncul secara bertahap saat model memproses permintaan. Ini mengurangi waktu tunggu dan membuat interaksi terasa lebih instan dan alami.

Antarmuka Pengguna Intuitif & Bersih: Desain aplikasi minimalis dan fokus pada kemudahan penggunaan. Tata letak yang rapi memastikan pengalaman yang menyenangkan tanpa distraksi.

Dukungan Markdown & Penyorotan Kode: Respons dari AI diformat dengan indah menggunakan Markdown, termasuk dukungan penuh untuk blok kode yang disorot (syntax highlighting). Ini sangat berguna untuk mendapatkan penjelasan teknis atau potongan kode yang mudah dibaca.

Tombol Salin Jawaban: Setiap respons AI dilengkapi dengan tombol "Salin" yang praktis, memungkinkan pengguna untuk menyalin seluruh jawaban ke clipboard mereka dengan satu klik.

Desain Responsif Penuh: Aplikasi ini dioptimalkan untuk berbagai ukuran layar, memastikan tampilan dan fungsionalitas yang optimal baik di desktop, tablet, maupun perangkat seluler.

Estetika Modern: Penggunaan font elegan (Montserrat), latar belakang gambar yang menyatu dengan efek overlay soft, dan animasi slide-in yang halus memberikan tampilan profesional dan menarik secara visual.

🛠️ Teknologi yang Digunakan
Proyek Smart Ask dibangun dengan kombinasi teknologi modern untuk backend dan frontend:

Backend (Node.js/Express.js):

Node.js (v18+): Lingkungan runtime JavaScript untuk membangun server.

Express.js: Framework web minimalis dan fleksibel untuk Node.js, digunakan untuk mengelola rute API dan menyajikan file statis.

dotenv: Untuk memuat variabel lingkungan dari file .env secara aman.

cors: Middleware Express.js untuk mengizinkan permintaan lintas domain.

replicate SDK: Pustaka resmi untuk berinteraksi dengan Replicate API, digunakan untuk model Granite.

fetch API (Native Node.js): Digunakan untuk melakukan permintaan HTTP ke Groq API (tidak memerlukan node-fetch eksternal di Node.js v18+).

Frontend (HTML/CSS/JavaScript):

HTML5: Struktur dasar halaman web.

CSS3 (dengan Tailwind CSS): Styling kustom dan framework CSS utilitas-pertama untuk desain responsif dan cepat.

JavaScript Vanilla: Logika interaktif di sisi klien.

Marked.js: Pustaka JavaScript untuk mengonversi teks Markdown menjadi HTML.

Highlight.js: Pustaka untuk penyorotan sintaksis kode di dalam blok Markdown.

Pengembangan:

node --watch: Fitur bawaan Node.js (v18+) untuk me-restart server secara otomatis saat ada perubahan kode selama pengembangan.

GitHub Desktop: Alat GUI untuk manajemen Git dan repositori GitHub.

🚀 Instalasi & Setup (Lokal)
Ikuti langkah-langkah di bawah ini untuk menjalankan proyek Smart Ask di lingkungan pengembangan lokal Anda.

1. Kloning Repositori
Jika Anda belum mengkloning repositori ini, lakukan di terminal Anda:

git clone https://github.com/MyrasYa/smart-ask.git 

2. Instal Dependensi
Pastikan Anda memiliki Node.js (versi 18 atau lebih baru) dan npm terinstal di sistem Anda. Kemudian, instal semua dependensi proyek:

npm install

3. Konfigurasi Variabel Lingkungan (.env)
Ini adalah langkah KRUSIAL untuk keamanan dan fungsionalitas aplikasi Anda.

Buat file baru bernama .env di direktori root proyek Anda (di samping server.js dan package.json).

Buka file .env tersebut dan tambahkan kunci API Anda dari Replicate dan Groq:

# Kunci API Replicate (untuk model Granite)
REPLICATE_API_TOKEN="r8_YOUR_REPLICATE_API_TOKEN_HERE"

# Kunci API Groq (untuk model Llama 3)
GROQ_API_KEY="sk_YOUR_GROQ_API_KEY_HERE"

# Konfigurasi mode demo (opsional)
# Atur ke 'true' untuk mengaktifkan batas prompt demo.
IS_DEMO=true
# Jumlah maksimum prompt dalam mode demo.
MAX_PROMPTS=10

Ganti "r8_YOUR_REPLICATE_API_TOKEN_HERE" dengan kunci API Replicate Anda yang sebenarnya. Anda bisa mendapatkannya di replicate.com/account.

Ganti "sk_YOUR_GROQ_API_KEY_HERE" dengan kunci API Groq Anda yang sebenarnya. Anda bisa mendapatkannya di groq.com/docs/api.

PENTING: Jangan pernah mengunggah file .env Anda ke repositori GitHub publik! File .gitignore sudah dikonfigurasi untuk mengabaikannya.

4. Verifikasi Gambar Latar Belakang
Pastikan file gambar latar belakang Anda (Flux_Dev_Deskripsi_Gambar_pemandangan_alam_misalnya_gunung_lan_1.jpg) berada di dalam folder public. Jika nama file Anda berbeda, pastikan untuk memperbarui jalur gambar di file public/style.css agar sesuai:

/* Dalam public/style.css */
body {
    background-image: url('/Flux_Dev_Deskripsi_Gambar_pemandangan_alam_misalnya_gunung_lan_1.jpg'); /* Pastikan jalur ini benar */
    /* ... properti lainnya ... */
}

🏃 Menjalankan Aplikasi
Setelah setup selesai, Anda bisa menjalankan aplikasi Anda:

Mode Pengembangan (dengan Hot-Reloading)
Gunakan skrip dev untuk pengembangan. Ini akan secara otomatis me-restart server saat Anda membuat perubahan pada file kode.

npm run dev

Anda akan melihat output di terminal yang menunjukkan server berjalan di http://localhost:3001.

Mode Produksi
Untuk menjalankan aplikasi dalam mode produksi (tanpa hot-reload), gunakan skrip start:

npm start

🌐 Mengakses Aplikasi
Setelah server berjalan, buka browser web Anda dan navigasikan ke:

http://localhost:3001

Anda akan melihat halaman beranda Smart Ask. Klik "Mulai Chatting Sekarang!" untuk berinteraksi dengan AI.

📝 Penggunaan Aplikasi
Pilih Provider AI: Di halaman chat, pilih antara "Granite (Replicate)" atau "Llama 3 (Groq)" dari dropdown yang tersedia.

Ketik Pertanyaan Anda: Masukkan pertanyaan atau prompt Anda di kolom input teks.

Kirim: Tekan tombol "Kirim" atau tekan Enter untuk mengirim pertanyaan dan mendapatkan jawaban dari AI.

Salin Jawaban: Gunakan tombol "Salin" yang muncul di bawah setiap jawaban AI untuk menyalin teks respons ke clipboard Anda dengan mudah.

📂 Struktur Proyek
smart-ask/
├── .env                  # File konfigurasi variabel lingkungan (TIDAK DIUNGGAH KE GIT)
├── node_modules/         # Folder dependensi Node.js (DIABAIKAN OLEH GIT)
├── public/               # File frontend yang dapat diakses publik
│   ├── index.html        # Halaman beranda utama
│   ├── chat.html         # Halaman antarmuka chat AI
│   ├── about.html        # Halaman "Tentang Kami"
│   ├── contact.html      # Halaman "Kontak"
│   ├── privacy.html      # Halaman "Kebijakan Privasi"
│   ├── terms.html        # Halaman "Syarat & Ketentuan"
│   ├── style.css         # Gaya CSS kustom dan penyesuaian Tailwind
│   ├── script.js         # Logika JavaScript frontend (interaksi chat, streaming)
│   └── Flux_Dev_Deskripsi_Gambar_pemandangan_alam_misalnya_gunung_lan_1.jpg # Gambar latar belakang
├── server.js             # Logika backend Node.js (server Express, integrasi API AI)
├── package.json          # Konfigurasi proyek, metadata, dan daftar dependensi
└── package-lock.json     # Mengunci versi dependensi untuk instalasi yang konsisten

⚠️ Catatan Penting: Penggunaan API & Billing
Layanan Berbayar: Perlu diketahui bahwa Replicate dan Groq adalah layanan AI berbayar (pay-per-use). Meskipun mereka mungkin menawarkan kredit gratis awal untuk pengguna baru, penggunaan berkelanjutan akan dikenakan biaya sesuai dengan konsumsi token atau waktu komputasi.

Pengamanan Billing: Kode backend Anda sudah dilengkapi dengan penanganan error yang akan memblokir permintaan ke API jika kunci API tidak valid atau jika layanan API mengindikasikan masalah billing (misalnya, 402 Payment Required, 429 Too Many Requests). Ini membantu mencegah biaya tak terduga.

Pantau Penggunaan: Selalu disarankan untuk memantau penggunaan API Anda melalui dashboard akun Replicate dan Groq Anda untuk melacak konsumsi dan mengelola potensi biaya.

☁️ Deploy ke Render (Ringkasan)
Untuk membuat aplikasi Anda live dan dapat diakses publik:

Pastikan Kode di GitHub: Unggah seluruh proyek Anda (kecuali .env dan node_modules yang diabaikan oleh .gitignore) ke repositori GitHub Anda.

Buat Akun Render: Daftar di render.com (disarankan menggunakan akun GitHub).

Buat Web Service Baru: Di dashboard Render, pilih "New" -> "Web Service".

Hubungkan Repositori: Pilih repositori GitHub smart-ask Anda.

Konfigurasi Build & Start:

Build Command: npm install

Start Command: npm start

Instance Type: Pilih "Free".

Tambahkan Variabel Lingkungan: Di bagian "Environment Variables", tambahkan REPLICATE_API_TOKEN, GROQ_API_KEY, IS_DEMO, dan MAX_PROMPTS dengan nilai yang sesuai.

Deploy! Render akan secara otomatis membangun dan deploy aplikasi Anda. URL publik akan diberikan setelah deploy berhasil.

📄 Lisensi
Proyek ini dilisensikan di bawah lisensi ISC.