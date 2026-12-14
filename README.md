# EcoRanger: Penjaga Ekosistem

Aplikasi edukasi kuis studi kasus konservasi alam dan satwa dilindungi Indonesia berbasis **React 19 + Vite + Tailwind CSS v4**, siap dipasang sebagai **PWA (offline)** maupun dibungkus menjadi aplikasi **Android APK** menggunakan **Capacitor**.

## Fitur Utama

- **12 Misi Konservasi Nusantara**: Mencakup studi kasus di Sumatra, Kalimantan, Jawa, Sulawesi, Papua, dan Nusa Tenggara.
- **Timer 20 Detik per Misi**: Dilengkapi indikator peringatan pada 5 detik terakhir serta penguncian atomik untuk mencegah skor ganda.
- **Bantuan 50:50**: Maksimal dua bantuan per sesi (satu kali per misi) untuk menghapus dua pilihan yang salah.
- **Feedback Edukasi Instan**: Penjelasan konservasi singkat dan jawaban benar setelah setiap misi.
- **Predikat dan Peringkat Lokal**: Rentang predikat `Ranger Pemula` (0-400), `Penjaga Hutan` (401-800), dan `Master Ekosistem` (801-1200) beserta lima skor lokal teratas di `localStorage`.
- **Audio Sintetis Web Audio API**: Efek suara klik, bantuan, benar, salah, waktu habis, dan selesai yang dapat diaktifkan atau dimatikan.
- **Siap Offline (PWA)**: Precaching seluruh aset aplikasi (HTML, JS, CSS, font lokal, ikon, dan ilustrasi) melalui Service Worker.

## Menjalankan Proyek Secara Lokal

```bash
npm install
npm run dev
```

## Pengujian dan Pemeriksaan Kode

```bash
npm test
npm run lint
```

## Build Web dan PWA Offline

```bash
npm run build
npm run preview
```

Untuk menguji mode offline PWA:
1. Buka hasil `npm run preview` pada browser berbasis Chromium saat online agar Service Worker terpasang dan aset tersimpan di cache.
2. Aktifkan mode *Offline* pada DevTools (tab Network) atau matikan koneksi internet.
3. Muat ulang halaman dan pastikan seluruh layar, 12 misi, audio, serta peringkat lokal tetap berfungsi.

## Build Android APK Tanpa Install Android Studio (GitHub Actions)

Proyek ini sudah dilengkapi workflow otomatis di `.github/workflows/android-apk.yml`:

1. Buat repository baru di GitHub, lalu unggah (push) seluruh folder proyek ini ke branch `main` atau `master`:
   ```bash
   git init
   git add .
   git commit -m "Initial EcoRanger project"
   git branch -M main
   git remote add origin https://github.com/USERNAME/ecoranger.git
   git push -u origin main
   ```
2. Buka repository Anda di GitHub, lalu masuk ke tab **Actions**.
3. Pilih workflow **Build Android APK** yang selesai berjalan (status hijau).
4. Di bagian **Artifacts** di bawah ringkasan workflow, klik **EcoRanger-debug-apk** untuk mengunduh file `app-debug.apk`.
5. Kirim `app-debug.apk` ke HP Android Anda, lalu ketuk untuk memasang (izinkan *Install unknown apps* jika diminta Android).

## Build Android APK Secara Lokal (Opsional dengan Android Studio)

1. Bangun aset web produksi terlebih dahulu:
   ```bash
   npm run build
   ```
2. Tambahkan platform Android (jika folder `android/` belum dibuat):
   ```bash
   npx cap add android
   ```
3. Sinkronkan aset web ke proyek Android setiap kali ada perubahan kode:
   ```bash
   npx cap sync android
   ```
4. Buka proyek di Android Studio untuk pengujian di emulator/perangkat dan pembuatan APK:
   ```bash
   npx cap open android
   ```
   Di Android Studio, pilih **Build > Build Bundle(s) / APK(s) > Build APK(s)**.

## Catatan Penyimpanan dan Privasi

Seluruh data nama Ranger, pengaturan suara, dan 5 peringkat tertinggi disimpan secara lokal di perangkat pengguna (`ecoranger_player_name`, `ecoranger_sound_enabled`, `ecoranger_leaderboard`) dan tidak dikirim ke server eksternal.
