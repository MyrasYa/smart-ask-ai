# Smart Ask

Smart Ask adalah aplikasi chat berbasis Express dan JavaScript untuk menggunakan model Granite melalui Replicate atau Llama melalui Groq. Jawaban ditampilkan sebagai respons streaming dan Markdown diproses dengan sanitasi sebelum ditampilkan.

## Fitur

- Pemilihan provider Replicate atau Groq
- Respons streaming
- Markdown dan penyorotan kode
- Batas ukuran prompt dan jumlah permintaan
- Header keamanan dan kebijakan konten
- Antarmuka responsif

## Persyaratan

- Node.js 18 atau lebih baru
- Akun dan kunci API Replicate atau Groq

## Instalasi

```bash
git clone https://github.com/MyrasYa/smart-ask-ai.git
cd smart-ask-ai
npm install
npm run build
```

Salin nilai konfigurasi yang dibutuhkan ke file `.env` di direktori root. Jangan pernah mengirim file `.env` ke Git.

```env
REPLICATE_API_TOKEN=
GROQ_API_KEY=
PORT=3001

# Aktifkan untuk membatasi penggunaan demo per alamat IP.
IS_DEMO=false
MAX_PROMPTS=10

# Jumlah permintaan yang diizinkan per IP per menit.
REQUESTS_PER_MINUTE=10

# Daftar origin frontend yang boleh mengakses API, dipisahkan koma.
FRONTEND_ORIGINS=
```

Gunakan minimal salah satu kunci API sesuai provider yang ingin diaktifkan. `FRONTEND_ORIGINS` dapat dikosongkan untuk penggunaan same-origin.

## Menjalankan

Development:

```bash
npm run dev
```

Production:

```bash
npm run build
npm start
```

Server lokal berjalan di `http://localhost:3001`.

## Struktur

```text
public/
  assets/
    css/
    images/
    js/
    vendor/
  pages/
    about.html
    chat.html
    contact.html
    index.html
    privacy.html
    terms.html
scripts/
  copy-assets.mjs
server.js
tailwind.config.js
```

## Deployment

Konfigurasi deployment saat ini ditujukan untuk proses Node.js berumur panjang seperti Render. Jalankan `npm run build` saat build, kemudian `npm start` sebagai start command.

Tambahkan variabel lingkungan yang dibutuhkan pada layanan hosting. Batasi akses publik dan monitor penggunaan API karena provider dapat mengenakan biaya.

## Audit dan pemeliharaan

- Jalankan `npm audit` sebelum mengubah dependensi.
- Jalankan `npm run build` setelah mengubah HTML yang memakai utility Tailwind.
- Jangan menempatkan kunci API, prompt, atau respons pengguna ke log.
