# Teman Sekolah – Petualangan Bima

Tagline: **"Belajar, Bermain, dan Mengenal Perasaan Bersama Bima!"**

Aplikasi game edukasi 2D interaktif bertema ruang kelas dan lingkungan sekolah yang ramah sensorik untuk siswa kelas 2 Sekolah Dasar dengan Gangguan Spektrum Autisme (ASD) dan ADHD. Materi mencakup mata pelajaran **PPKn** dan **Bahasa Indonesia**.

## Konsep Game & Fitur Utama

1. **Peta Petualangan Sekolah 2D**
   - Menggantikan tampilan dashboard konvensional menjadi peta sekolah dengan 5 lokasi interaktif: **Gerbang Sekolah**, **Ruang Cerita**, **Taman Perasaan**, **Area Antre**, dan **Ruang Penghargaan**.
   - Papan misi harian dengan seluruh misi selalu terbuka tanpa paksaan urutan atau penguncian.
2. **Sistem Karakter & Dialog Bima**
   - Karakter 2D Bima yang konsisten dengan 6 ekspresi (`senang`, `bingung`, `berpikir`, `semangat`, `tenang`, `memberi apresiasi`) serta balon dialog singkat.
3. **Misi 1: Petualangan di Perpustakaan (`InteractiveStory`)**
   - Buku cerita sosial bergambar *"Bima Belajar Mengantre"* dengan 3 halaman, balon dialog Bima, penyimpanan posisi halaman, dan pembacaan suara.
4. **Misi 2: Taman Perasaan (`EmotionGarden`)**
   - Taman sekolah dengan 4 karakter ekspresif 2D (`Senang`, `Marah`, `Lelah`, `Butuh Istirahat`) serta pilihan non-menghakimi *"Aku belum tahu perasaanku."*
5. **Misi 3: Tantangan Area Antre (`QueueMiniGame`)**
   - Permainan menyusun 3 langkah antre yang mendukung **Drag and Drop** serta tombol **panah atas dan bawah** untuk tablet dan aksesibilitas motorik/keyboard, dilengkapi petunjuk lembut tanpa hukuman.
6. **Ruang Penghargaan & Buku Koleksi Stiker (`StickerCollection`)**
   - Koleksi **Bintang Pembaca Hebat**, **Stiker Mengenal Perasaan**, dan **Lencana Teman yang Sabar** tanpa leaderboard atau kompetisi.
7. **Aksesibilitas Khusus ASD & ADHD**
   - **Mode Fokus** untuk memperbesar fokus utama dan menyembunyikan dekorasi lain.
   - **Kontrol Suara Global** (mute/unmute) + Web Speech API Bahasa Indonesia (`id-ID`) tanpa suara otomatis.
   - Pengaturan ukuran teks (`Kecil`, `Sedang`, `Besar`), mode warna (`Pastel Lembut`, `Kontras Tinggi`), pengurangan animasi, dan tombol reset progres dengan konfirmasi di `LocalStorage`.

## Menjalankan Proyek

```bash
npm install
npm run dev
```

Build produksi:

```bash
npm run build
```
