# TOEFL Prep

Web latihan TOEFL interaktif, statis (HTML/CSS/JS murni, tanpa build dan tanpa server).

## Fitur
- **Structure & Written Expression**: sentence completion dan error identification gaya TOEFL ITP.
- **Reading**: passage akademik; paragraf yang dirujuk soal disorot otomatis.
- **Listening** format ITP: Part A (dialog pendek dan idiom), Part B (percakapan), Part C (kuliah), dibacakan lewat text-to-speech browser. Simulasinya meniru ujian asli: audio otomatis sekali, pertanyaan dibacakan narator, jeda 12 detik, tanpa kembali. Ada tombol **Tes suara**, dan simulasi berhenti menunggu kalau suara perangkat gagal.
- **Kosakata**: flashcard 40 kata akademik dengan pengulangan berjadwal (sistem kotak Leitner: kartu muncul lagi setelah 1, 3, 7, 14, lalu 30 hari; maksimal 10 kata baru per hari), plus kuis sinonim.
- **Writing**: prompt Academic Discussion dan esai, timer, penghitung kata, draf tersimpan otomatis, checklist.
- **Mode Latihan** (pembahasan langsung; soal yang dilewati tidak dihitung salah) dan **Mode Simulasi** (berwaktu, nilai di akhir).
- **Bank kesalahan**: soal yang salah bisa diulang.
- **Tes simulasi lengkap**: Listening → Structure → Reading berurutan, lalu satu skor total ITP lengkap dengan rentang perkiraan dan level CEFR.
- **Estimasi skor**: tabel konversi raw score bergaya ITP (bukan tabel resmi ETS) plus rentang ketidakpastian.
- **Analisis kelemahan per tipe soal**: setiap jawaban dikelompokkan ke 21 tipe (mis. inversi, parallel structure, inferensi, makna tersirat). Halaman Progres menampilkan akurasi per tipe, 3 titik terlemah beserta tips, dan tombol latihan khusus tipe itu.
- **Target skor dan rencana harian**: isi skor tujuan, tanggal tes, dan waktu belajar (15, 30, atau 60 menit per hari). Beranda lalu menampilkan daftar tugas hari itu: kosakata, tipe soal terlemah, bank kesalahan, bahan yang jarang dikerjakan, dan simulasi berkala untuk mengukur skor. Tugas tercentang otomatis, dan rencananya diringankan menjelang tes.
- **Progres**: riwayat, streak harian, dan tren skor tes lengkap. Semua tersimpan di `localStorage`, dan bisa diunduh lalu diimpor ke browser atau perangkat lain.
- Bisa dipasang sebagai aplikasi (PWA) dan dibuka tanpa internet setelah kunjungan pertama.
- Mode gelap, responsif, pintasan keyboard (`A`–`D`, `Enter`).

## Menjalankan
Buka `index.html` langsung di browser (Chrome/Edge disarankan untuk Listening). Fitur offline/PWA hanya aktif lewat `http(s)`, misalnya `python -m http.server`.

Untuk online gratis: push ke GitHub, lalu aktifkan **Settings → Pages → Deploy from branch** (root).

## Menambah soal
Semua soal ada di [`js/data.js`](js/data.js). Tambahkan objek baru ke array yang sesuai dengan `id` unik.
`answer` adalah indeks opsi yang benar (0 = opsi pertama). Opsi diacak otomatis, jadi jangan sebut huruf A/B/C/D di `explain`.
Soal Structure butuh field `skill` (daftar kuncinya ada di `SKILLS` dalam `js/app.js`); tipe soal Reading dan Listening dideteksi otomatis dari kalimat pertanyaannya.

## Menguji
Tanpa dependensi tambahan:
```
node tests/check-data.js   cek bank soal (id, opsi, kunci, paragraf, tipe); jalankan setiap kali mengubah data.js
node tests/e2e.mjs         uji situs di headless Chrome, ±1 menit, termasuk ukuran layar HP (butuh Node 22+ dan Chrome)
```
`check-data.js` juga menampilkan jumlah soal per tipe dan seberapa sering kunci adalah opsi terpanjang. Uji browser memakai suara tiruan, jadi suara Listening asli tetap perlu didengarkan sendiri.

## Struktur
```
index.html      kerangka halaman
css/style.css   tampilan (tema terang/gelap)
js/data.js      bank soal, kosakata, prompt writing
js/app.js       routing, mesin kuis, TTS, progres, rencana harian
sw.js           service worker (offline)
tests/          uji data soal dan uji browser
manifest.webmanifest, icons/   data aplikasi PWA
```
