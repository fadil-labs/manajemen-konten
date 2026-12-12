# Bisa Tidak Data TikTok Affiliate Diambil Otomatis?

> **Jawaban singkat: tidak — belum bisa, dan sebaiknya tidak dipaksakan sekarang.**
> Tapi bukan berarti tidak ada jalan. Ada 3 tingkat kemungkinan, dan yang realistis untuk Anda ada di tingkat 1–2.

---

## 1. Kenapa tidak bisa otomatis (hari ini)

| Jalur | Status | Alasan |
|---|---|---|
| **API resmi untuk kreator affiliate** | ❌ Tidak ada | TikTok/Tokopedia tidak membuka endpoint publik untuk membaca performa affiliate. Yang ada hanya API untuk **Seller** (pemilik toko) dan **Partner/Agency** berizin. Anda bukan keduanya. |
| **Export CSV dari dashboard** | ❌ Tidak ada | Halaman Analitik Reward & Daftar Produk tidak menyediakan tombol unduh. Yang bisa: pilih teks, salin. |
| **Akses mobile-only** | ❌ Terbatas | Anda juga menyebut bahwa akses utama via PC. Sebagian fitur memang hanya di app. |
| **Scraping via browser otomatis** | ⚠️ Berisiko | Melanggar ketentuan platform. Akun Anda = sumber penghasilan. Satu pemblokiran/limit = seluruh pendapatan berhenti. |
| **Ekstensi browser login otomatis** | ⚠️ Berisiko | Sama: kredensial & akun dipertaruhkan. Nilai manfaatnya kecil (lihat §3). |

**Kesimpulan:** pintu resmi tidak ada. Pintu tidak resmi berbahaya. Jadi **jangan bangun aplikasi yang bergantung pada pintu itu.**

---

## 2. Tiga tingkat kemungkinan (urut aman → berisiko)

### Tingkat 1 — Tempel dari clipboard *(AMAN · sudah berjalan di aplikasi ini)* ⭐
Tabel di dashboard **bisa disalin** (Ctrl+A → Ctrl+C) lalu ditempel ke aplikasi. Parser di aplikasi ini sudah
membaca format `nama · GMV · unit`, mengenali SKU, dan meminta Anda memverifikasi sebelum simpan.

- **Risiko:** nol. Tidak melanggar apa pun.
- **Kecepatan:** ±2,5 menit/hari untuk seluruh data.
- **Sudah jadi** di `app/src/pages/InputData.tsx`.

### Tingkat 2 — OCR screenshot *(RISIKO RENDAH)*
Anda screenshot halaman (di HP atau PC) → unggah → teks diekstrak → dikoreksi manual → simpan.

- Cocok kalau menyalin teks dari PC terasa sulit karena tabelnya berantakan.
- **Wajib ada langkah koreksi** — angka Rp dan titik ribuan sering salah baca.
- Bisa dibangun lokal (Tesseract) atau via layanan OCR.

### Tingkat 3 — Otomasi browser *(RISIKO TINGGI · tidak disarankan)*
Playwright/Puppeteer login sebagai Anda, klik menu, ambil tabel.

- **Masalah:** captcha, verifikasi 2 langkah, deteksi bot, perubahan tampilan → rusak setiap beberapa minggu.
- **Konsekuensi terburuk:** akun dibatasi/ditangguhkan. Dengan 100% pendapatan bergantung pada **satu** akun &
  **satu** program, kerugiannya jauh melebihi penghematan 2 menit/hari.

---

## 3. Hitungan yang membuat keputusan ini jelas

| | Manual tempel | Otomasi browser |
|---|---|---|
| Waktu | 2,5 menit/hari | 0 menit (kalau berhasil) |
| Waktu membangun | 0 (sudah ada) | 2–6 minggu |
| Perawatan | 0 | berkelanjutan (tampilan berubah) |
| Risiko akun | **nol** | sedang–tinggi |
| Hemat waktu | — | ±18 jam/tahun |

**Kesimpulan:** otomasi menghemat ±18 jam/tahun dengan risiko kehilangan seluruh sumber pendapatan.
Rasio risiko-manfaatnya buruk.

---

## 4. Kalau tetap ingin otomatis — jalur yang benar

1. **Jadi Seller**, bukan hanya kreator affiliate. Seller Center memiliki akses data lebih lengkap (dan opsi export
   yang lebih baik pada sebagian akun). Ini juga **menyelesaikan masalah 100% ketergantungan satu kanal**.
2. **Gabung program Partner/Agency** berizin TikTok — mereka punya akses API resmi.
3. **Minta akses resmi** ke TikTok via form partner. Ini proses bisnis, bukan teknis — perlu waktu & kualifikasi.
4. Sementara menunggu: pakai **Tingkat 1** dan isi datanya dengan disiplin. Volume Anda hanya ±15 baris/hari.

> **Aturan yang saya pegang:** jangan pernah membuat skrip yang login memakai akun milik Anda tanpa izin tertulis
> dari pemilik platform. Itu bukan sekadar soal teknis — itu soal kehilangan akun yang jadi sumber penghasilan.

---

## 5. Yang sudah disiapkan aplikasi untuk jalur ini

- **Parser tempel** yang berfungsi (format `nama · GMV · unit`, mendukung `Rp 5,2jt`, `675,4K`, `5.200.000`).
- **Pencocokan SKU otomatis** — nama panjang di platform dipetakan ke SKU internal, ditandai `baru` bila belum dikenal.
- **Kolom `input_mode`** (`tempel` / `manual` / `ocr` / `csv`) di setiap baris → asal data selalu bisa ditelusuri.
- **Indikator kelengkapan** (mis. 22/30 hari terisi) → dashboard tidak berpura-pura punya sebulan penuh.
- **Struktur data siap impor** bila suatu hari Anda mendapat akses resmi: cukup tambah `csv` sebagai mode.

---

## 6. Rekomendasi akhir

**Jangan kejar otomasi. Kejar konsistensi.**

Data 3 bulan yang **lengkap dan jujur** jauh lebih berharga daripada data 1 tahun yang bolong-bolong karena
prosesnya rapuh. Dengan ±15 baris/hari, disiplin 2,5 menit mengalahkan 2 minggu rekayasa yang berisiko.

Kalau nanti Anda sudah jadi Seller atau punya akses partner, aplikasi ini siap — tinggal menambah satu jalur input
tanpa mengubah struktur data.
