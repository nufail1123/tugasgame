# Teman Sekolah - Belajar Perasaan & Antre Bersama Bima

Aplikasi web edukasi interaktif berupa buku cerita sosial dan papan aktivitas digital untuk siswa kelas 2 Sekolah Dasar dengan Gangguan Spektrum Autisme (ASD) dan ADHD.

Materi pembelajaran mencakup mata pelajaran **PPKn** dan **Bahasa Indonesia** dengan tema **"Mengenal Perasaan dan Cara Antre di Kelas"**.

## Fitur Utama

1. **Beranda Kelas (Dashboard)**
   - Sapaan hangat, ilustrasi Bima di ruang kelas, peta kegiatan hari ini, dan pelacak progres bintang otomatis.
2. **Buku Cerita Sosial Interaktif ("Bima Belajar Mengantre")**
   - 3 slide cerita berurutan dengan ilustrasi karakter Bima yang konsisten, tombol navigasi besar, dan pemutar suara Bahasa Indonesia (`Text-to-Speech`).
3. **Kartu Perasaan (Emotion Board)**
   - 4 kartu emosi besar (`SENANG`, `MARAH`, `LELAH`, `BUTUH ISTIRAHAT`) serta tombol opsional `Aku Belum Tahu`, dilengkapi kalimat bantuan dan pembacaan suara.
4. **Mini Game Urutan Antre**
   - Permainan menyusun 3 langkah antre yang mendukung **Drag and Drop** serta tombol **panah atas/bawah** yang ramah tablet dan keyboard.
5. **Rangkuman & Penghargaan**
   - Menampilkan capaian kegiatan, total bintang, ringkasan materi, dan opsi mengulang belajar tanpa kompetisi atau hukuman.
6. **Aksesibilitas Khusus ASD & ADHD**
   - Text-to-Speech Bahasa Indonesia (`id-ID`) dengan kecepatan suara tenang dan tanpa putar otomatis.
   - **Mode Fokus** untuk menyederhanakan layar ke satu aktivitas utama.
   - Pengaturan ukuran teks (`Kecil`, `Sedang`, `Besar`), mode warna (`Pastel Lembut` dan `Kontras Tinggi`), pengurangan animasi, navigasi sederhana, serta tombol reset progres dengan konfirmasi.
   - Penyimpanan progres dan preferensi lokal menggunakan `LocalStorage` (tanpa backend/database).

## Teknologi yang Digunakan

- Vue 3 (Composition API)
- Vite
- Tailwind CSS
- Vue Router
- Lucide Vue Next
- Web Speech API & HTML5 Drag and Drop API

## Cara Menjalankan di Lokal

Pastikan Node.js dan npm sudah terpasang, lalu jalankan perintah berikut di direktori proyek:

```bash
npm install
npm run dev
```

Untuk membuat build produksi:

```bash
npm run build
```
