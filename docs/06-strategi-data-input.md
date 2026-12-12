# Strategi Input Data — Hanya TikTok Affiliate, Akses via PC

> **Batasan yang Anda sampaikan:** seluruh data yang tersedia hanya dari **TikTok Affiliate**
> (TikTok Shop untuk Kreator). Selain itu **tidak ada akses data** — termasuk data penjualan toko sendiri
> (Seller), data platform lain, dan fitur yang hanya ada di aplikasi mobile.
>
> Dokumen ini menyesuaikan **seluruh rancangan aplikasi** dengan kenyataan itu.
> Kesimpulan besarnya: **jangan bangun aplikasi yang bergantung pada impor otomatis.**
> Bangun aplikasi yang **cepat diisi manual dari PC** — dan itu sangat mungkin, karena volume data Anda kecil.

---

## 1. Konsekuensi langsung (jujur, tanpa basa-basi)

| Rencana sebelumnya | Kenyataannya | Penyesuaian |
|---|---|---|
| Impor CSV dari seller center | **Tidak tersedia** — tidak ada akses Seller | Buang dari MVP |
| Impor GMV teratribusi per produk 60–90 hari | Hanya bisa dilihat di layar Affiliate | **Catat bertahap**, bukan impor massal |
| Atribusi konten → order sendiri | Tidak ada data order mentah | Pakai angka **GMV teratribusi** apa adanya dari platform |
| Dashboard otomatis penuh | Butuh data yang tidak ada | Dashboard **dari data yang Anda isi** |
| Buka kanal Seller sebagai pendapatan kedua | Tidak ada akses data Seller | Tetap relevan sebagai **rencana bisnis**, tetapi **di luar aplikasi** |

**Yang tetap bisa dilakukan dengan sangat baik:** mengukur **komisi/reward**, **GMV teratribusi**,
**performa konten**, **margin per konten**, dan **keputusan realokasi produk**.
Itu sudah cukup untuk mengubah pendapatan — karena masalah utama Anda (82% tayangan → Rp 0) bisa
dideteksi **hanya** dari dua tabel yang Anda punya.

---

## 2. Volume data Anda kecil — ini kunci

Per hari, data yang perlu dicatat:

| Data | Baris/hari | Waktu |
|---|---:|---:|
| Reward total + per sumber | 1–2 baris | 15 detik |
| Produk dengan GMV (Daftar produk) | 3–8 baris | 60 detik |
| Konten baru tayang + metrik | 1–10 baris | 60 detik |
| **Total** | **± 10–20 baris** | **± 2–3 menit** |

**Artinya:** 6 order, 5 produk, dan belasan konten per hari **tidak butuh otomasi**. Yang dibutuhkan adalah
**antarmuka input yang cepat** dan **jadwal yang disiplin**. Ini juga alasan kuat untuk **menurunkan volume konten**
(temuan `docs/04`): 30 video/hari memang tidak mungkin dicatat dengan jujur oleh satu orang.

---

## 3. Tiga jalur input (urut dari tercepat)

### Jalur 1 — Tempel tabel dari clipboard *(jalur utama)* ⭐
Di PC, tabel TikTok Affiliate bisa **dipilih dan disalin** (Ctrl+A → Ctrl+C pada area tabel).
Aplikasi menyediakan kotak tempel: **teks mentah → otomatis diurai jadi tabel → Anda cek → simpan.**

```
Tempel di sini:
Xiaomi TV A Pro 55 2026 | Layar 4K      Rp 5,2jt    1
Xiaomi TV A 43" FHD 2026                Rp 2,7jt    1
COOCAA 32 inch HD Smart LED TV          Rp 1,7jt    1
                    ↓ parser
[ Produk ]                    [ GMV ]      [ Unit ]
Xiaomi TV A Pro 55 2026    → Rp 5.200.000 → 1   ✔ cocokkan ke SKU
```

- **Aman**: tidak melanggar ketentuan platform, tidak perlu login otomatis, tidak perlu ekstensi.
- **Cepat**: 1 halaman = 1 tempel.
- **Tahan perubahan**: kalau tampilan platform berubah, parser diperbaiki; data tetap bisa diisi manual.

### Jalur 2 — Input manual tabel *(cadangan)*
Form ringkas: tanggal · produk (dropdown dengan pencarian) · GMV · unit. **Enter** untuk baris berikutnya.
Untuk 5 baris, ini lebih cepat daripada menyalin.

### Jalur 3 — OCR screenshot *(bantuan, bukan kebenaran)*
Unggah/letakkan/Ctrl+V screenshot → teks diekstrak di browser (Tesseract WASM, tanpa unggah ke server)
→ **wajib dikoreksi sebelum disimpan**.

**Cara kerjanya (terpasang di aplikasi):**
1. Gambar diperbesar ke lebar ~3000 px, kontras ditekan, warna biru tombol "Sambungkan" dipertahankan.
   Mesin: `tesseract.js` + model bahasa Indonesia + core WASM, semuanya disajikan dari `app/public/ocr/`
   (total 7,7 MB, hanya diunduh saat OCR pertama dipakai).
2. Tesseract bahasa Indonesia membaca tiap baris tabel → diambil nama, harga, dan estimasi komisi.
3. Nama dicocokkan ke **produk yang benar-benar ada di database** (bukan daftar kata kunci tetap),
   bobot lebih besar untuk angka/model number, dan harga ±12% ikut menambah keyakinan.
4. Hasil masuk tab **Katalog OCR**: nama/harga/komisi bisa diedit, produk bisa dipilih manual,
   lalu disimpan ke tabel `katalog_ocr` sebagai riwayat tarif.

**Batas nyata (hasil uji 12 Des 2026, tabel sintetis 6 baris "Produk show"):**

| Lebar screenshot | Harga terbaca | Keyakinan |
|---|---|---|
| 550 px | 0 / 12 | 25% |
| 800 px | 3 / 12 | 30% |
| 1000 px | 11 / 12 | 64% |
| 1100 px | 12 / 12 | 76% |
| 1920 px | 12 / 12 | 86% |

Artinya: screenshot dari PC (biasanya ≥1280 px) aman; tangkapan layar HP yang diperkecil
sering di bawah ambang dan aplikasi memberi tahu bahwa tidak ada baris terbaca, bukan menampilkan angka palsu.
**Jangan jadikan satu-satunya jalur** — angka Rp dan titik ribuan tetap rawan salah baca.

> **Yang sengaja TIDAK dipakai:** bot/ekstensi yang login otomatis ke akun Anda untuk mengambil data.
> Itu berisiko melanggar ketentuan platform dan bisa membahayakan akun yang menjadi sumber penghasilan Anda.
> Keuntungannya kecil dibanding risikonya — volume data Anda hanya belasan baris/hari.

---

## 4. Ritual 5 menit/hari (dari PC)

```
Buka 2 tab: [TikTok Affiliate]  [KontenOps]

1. Analitik Reward  → salin total hari ini + per sumber     → tempel   (~40 dtk)
2. Daftar produk    → salin tabel GMV teratribusi           → tempel   (~40 dtk)
3. Postingan        → salin 10 konten teratas + metrik      → tempel   (~40 dtk)
4. Planner          → ubah status konten yang tayang        → klik     (~30 dtk)
5. Selesai. Dashboard terisi.                             TOTAL ± 2,5 mnt
```

**Mingguan (10 menit, tiap Senin):** tempel jendela **7 / 30 / 60 hari** dari Analitik Reward,
lalu bandingkan dengan minggu lalu. Ini yang memberi kurva — karena platform hanya menampilkan agregat jendela,
bukan deret harian.

**Bulanan:** unduh laporan PDF dari aplikasi untuk arsip. Setelah 3 bulan, Anda punya **deret waktu
yang tidak dimiliki siapa pun** — termasuk kompetitor Anda.

---

## 5. Kualitas data: cara menjaga agar angka bisa dipercaya

1. **Isi `jenis_hari`** (`biasa` / `event`). Tanpa ini, lonjakan 8 Des akan terbaca sebagai "pertumbuhan"
   padahal efek kampanye. Ini sudah ada di skema (`reward_harian.jenis_hari`).
2. **Catat `komisi_pct` bila terlihat.** Kalau tidak, aplikasi memakai asumsi (default 7%) dan
   **menandainya sebagai estimasi** — jangan pernah ditampilkan seolah fakta.
3. **Jangan mencampur jendela waktu.** Reward "7 hari" dan "30 hari" adalah agregat berbeda;
   simpan per jendela, jangan dijumlahkan mentah.
4. **Selalu simpan `sumber`** (`input_mode`: tempel / manual / ocr / csv) pada setiap baris.
   Kalau ada angka aneh, Anda tahu asalnya.
5. **Satu angka = satu baris.** Tidak ada sel gabungan, tidak ada "catatan bebas" yang tidak bisa dihitung.

---

## 6. Yang harus diubah di aplikasi (sudah saya terapkan)

| Komponen | Sebelum | Sesudah |
|---|---|---|
| Modul input | "Impor CSV" | **"Input Data"**: tempel-teks · manual · OCR |
| Asumsi | Data otomatis tersedia | **Data terisi bertahap**, dashboard menandai kelengkapan |
| Skema | `sumber: import` | `input_mode`: `tempel` / `manual` / `ocr` / `csv` |
| Indikator | — | **"Kelengkapan data"**: berapa hari terisi dari 30 — supaya dashboard jujur |
| MVP | Impor CSV sebagai inti | **Input cepat sebagai inti**; CSV/otomasi menyusul |

**Prinsip baru: "jujur soal data".** Dashboard menampilkan **7 dari 30 hari terisi**, bukan berpura-pura
punya sebulan penuh. Data bolong lebih baik daripada data karangan.

---

## 7. Peluang yang tetap terbuka hanya dengan data Affiliate

| Pertanyaan | Bisa dijawab? | Dengan data apa |
|---|---|---|
| Produk mana yang menghasilkan komisi? | ✅ Ya | Daftar produk + GMV teratribusi |
| Konten mana yang menghasilkan? | ✅ Sebagian | Postingan + GMV teratribusi (bila ada per konten) |
| Apakah 82% tayangan itu sia-sia? | ✅ Ya | Postingan + Daftar produk |
| Jam tayang terbaik? | ⚠️ Perlu 4–8 minggu pengumpulan | Planner + metrik konten |
| Margin per konten? | ✅ Ya, bila biaya diisi | `biaya_produksi` + reward |
| Penjualan non-affiliate? | ❌ Tidak | — (di luar jangkauan) |
| Retensi & sumber trafik? | ❌ Tidak | — (di luar jangkauan) |

---

## 8. Rekomendasi akhir

1. **Bangun aplikasi yang "input-first", bukan "import-first".** Ini keputusan arsitektur terpenting
   setelah batasan ini. Semua usaha teknis diarahkan ke kecepatan *input*, bukan ke integrasi yang tidak mungkin.
2. **Turunkan volume konten** ke tingkat yang bisa dicatat dengan jujur (6–10/hari). Konsistensi data
   lebih berharga daripada jumlah upload.
3. **Mulai hari ini, tanpa menunggu aplikasi**: satu spreadsheet baru dengan kolom
   `tanggal · sumber · reward · produk · gmv · unit · jenis_hari · catatan` — cukup 8 kolom.
   Aplikasi nanti hanya mempercepat dan menganalisis apa yang sudah Anda mulai.
4. **Jangan kejar otomasi.** Dengan 12–20 baris/hari, 2–3 menit manual mengalahkan 2 minggu membangun integrasi
   yang rapuh dan berisiko.

---

## 9. Tambahan 12 Des 2026 — jalur input keempat: riset pasar

Setelah tarif riil masuk lewat Jalur 1 (screenshot "Produk show"), muncul kebutuhan baru:
**mengisi daftar peluang yang belum dimiliki akun**. Ini jalur terpisah dan tidak menggantikan tiga jalur di atas.

| Sumber data | Cara masuk | Tingkat keyakinan |
|---|---|---|
| Tarif riil produk sendiri | Jalur 1 (screenshot) → `src/data/katalog.ts` | **Terverifikasi** |
| Benchmark pasar (komisi kategori, pertumbuhan kategori) | Riset manual → `src/data/risetPasar.ts`, tiap baris wajib punya `sumber` | **Benchmark** |
| Produk kandidat baru (belum ada tarif) | `src/data/kandidat.ts` (k18–k25) | **Perlu dicek** |
| Hasil penjualan nyata | Jalur 2 (tempel dari dashboard) | **Terverifikasi setelah tayang** |

**Aturan yang dipakai di aplikasi:**
1. Setiap peluang di `risetPasar.ts` punya `status` (`terverifikasi` / `benchmark` / `perlu-cek`) yang tampil sebagai
   badge di UI. Angka benchmark tidak boleh tampil seolah tarif akun.
2. Kalau sebuah peluang punya nomor baris `riil` yang menunjuk ke `katalog.ts`, komisi yang dipakai untuk skor
   dihitung dari **rata-rata komisi rupiah riil** (`komisiAcuan()`), bukan dari titik tengah rentang pasar.
3. Tidak ada GMV per produk di data riset. Skor sengaja tidak memakai GMV karena tidak ada sumber publik yang bisa
   diverifikasi untuk pasar Indonesia — lihat `docs/08` §8.

**Konsekuensi ke jalur input:** tidak ada. Jalur 1–3 tetap satu-satunya cara memasukkan angka riil.
Riset hanya menentukan **produk apa yang layak dikejar lebih dulu**, bukan menggantikan pencatatan harian.
