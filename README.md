# TOEFL Prep

Web latihan TOEFL interaktif, statis (HTML/CSS/JS murni, tanpa build dan tanpa server).

## Fitur
- **Structure & Written Expression**: sentence completion dan error identification gaya TOEFL ITP.
- **Reading**: passage akademik; paragraf yang dirujuk soal disorot otomatis.
- **Listening** format ITP: Part A (dialog pendek dan idiom), Part B (percakapan), Part C (kuliah), dibacakan lewat text-to-speech browser. Simulasinya meniru ujian asli: audio otomatis sekali, pertanyaan dibacakan narator, jeda 12 detik, tanpa kembali.
- **Kosakata**: flashcard 40 kata akademik, kuis sinonim, penanda "sudah hafal".
- **Writing**: prompt Academic Discussion dan esai, timer, penghitung kata, draf tersimpan otomatis, checklist.
- **Mode Latihan** (pembahasan langsung) dan **Mode Simulasi** (berwaktu, nilai di akhir).
- **Bank kesalahan**: soal yang salah bisa diulang.
- **Tes simulasi lengkap**: Listening → Structure → Reading berurutan, lalu satu skor total ITP lengkap dengan rentang perkiraan dan level CEFR.
- **Estimasi skor**: tabel konversi raw score bergaya ITP (bukan tabel resmi ETS) plus rentang ketidakpastian.
- **Analisis kelemahan per tipe soal**: setiap jawaban dikelompokkan ke 21 tipe (mis. inversi, parallel structure, inferensi, makna tersirat). Halaman Progres menampilkan akurasi per tipe, 3 titik terlemah beserta tips, dan tombol latihan khusus tipe itu.
- **Progres**: riwayat, streak harian, dan tren skor tes lengkap. Semua tersimpan di `localStorage`.
- Mode gelap, responsif, pintasan keyboard (`A`–`D`, `Enter`).

## Menjalankan
Buka `index.html` langsung di browser (Chrome/Edge disarankan untuk Listening).

Untuk online gratis: push ke GitHub, lalu aktifkan **Settings → Pages → Deploy from branch** (root).

## Menambah soal
Semua soal ada di [`js/data.js`](js/data.js). Tambahkan objek baru ke array yang sesuai dengan `id` unik.
`answer` adalah indeks opsi yang benar (0 = opsi pertama). Opsi diacak otomatis, jadi jangan sebut huruf A/B/C/D di `explain`.
Soal Structure butuh field `skill` (daftar kuncinya ada di `SKILLS` dalam `js/app.js`); tipe soal Reading dan Listening dideteksi otomatis dari kalimat pertanyaannya.

## Struktur
```
index.html      kerangka halaman
css/style.css   tampilan (tema terang/gelap)
js/data.js      bank soal, kosakata, prompt writing
js/app.js       routing, mesin kuis, TTS, progres
```
