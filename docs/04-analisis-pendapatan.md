# Analisis Pendapatan (GMV Teratribusi) — Lampiran 5

> Sumber: tangkapan layar **Daftar produk — GMV Teratribusi**, tampilan **"Hari Ini"**, **12 Des 2026 (GMT+7)**.
> Ini adalah **data pendapatan pertama** dalam berkas yang Anda berikan. Semua temuan sebelumnya hanya
> berbasis tayangan/suka; sekarang kita bisa membedakan **konten yang ramai** dari **konten yang menghasilkan uang**.
> Angka di bawah adalah angka yang tercetak di layar. Turunan diberi label *indikatif* karena sampelnya 1 hari.

---

## 1. Angka mentah

| # | Produk | GMV teratribusi | Unit terjual | Harga/unit (turunan) | Porsi GMV |
|---|---|---:|---:|---:|---:|
| 1 | Xiaomi TV A Pro 55 2026 \| Layar 4K | **Rp 5.200.000** | 1 | Rp 5.200.000 | 48,3% |
| 2 | Xiaomi TV A 43" FHD 2026 | **Rp 2.700.000** | 1 | Rp 2.700.000 | 25,1% |
| 3 | COOCAA 32 inch HD Smart LED TV | **Rp 1.700.000** | 1 | Rp 1.700.000 | 15,8% |
| 4 | SOSEKI Transparan Soy Milk Maker | **Rp 675.400** | 1 | Rp 675.400 | 6,3% |
| 5 | [Set] [Super Creators] HAN RIVER 4-in-1 | **Rp 497.400** | 2 | Rp 248.700 | 4,6% |
| | **TOTAL** | **Rp 10.772.800** | **6** | **AOV Rp 1.795.467** | 100% |

**Satu hari: 6 unit → Rp 10,77 juta.**

> ### ⚠️ KOREKSI (dari `docs/05-analisis-reward-komisi.md`)
> Ekstrapolasi awal saya "≈ Rp 323 juta/bulan" **SALAH — terlalu tinggi ±14,4×**.
> Data reward menunjukkan **reward/GMV 12 Des = 6,94%**; dengan proxy komisi 7%, GMV implied **30 hari ≈ Rp 22,4 juta**.
> **12 Desember adalah hari terbaik (±14× rata-rata harian), bukan hari biasa.** Pakai angka terkoreksi:
> **GMV ≈ Rp 22 jt/bulan, reward ≈ Rp 1,57 jt/bulan.**

**Struktur pendapatan: 3 TV = 73,3% GMV dari 3 unit.** Satu unit TV Pro 55 saja = 48% pendapatan hari itu.

---

## 2. Temuan terpenting: **tayangan dan pendapatan bergerak berlawanan arah**

Ini perubahan diagnosis paling besar dibanding review pertama.

| SKU | Posisi di data **tayangan** (28 hari) | Posisi di data **GMV** (hari ini) |
|---|---|---|
| **Samsung Mesin Cuci WABOH42** | **Juara #1** — 8 dari 10 konten teratas, **123 rb tayangan (82%)** | **Tidak muncul sama sekali** — Rp 0 |
| **Xiaomi TV A Pro 55** | Tidak masuk top-10 tayangan; konten TV 55 hanya 85 suka | **Juara #1 GMV** — Rp 5,2 jt (48%) |
| **Xiaomi TV A 43" FHD** | 89 suka, tidak masuk top-10 | **Rp 2,7 jt (25%)** |
| **COOCAA 32"** | Tidak muncul di daftar konten teratas | **Rp 1,7 jt (16%)** |
| **SOSEKI Soy Milk Maker** | 362 suka (juara #2 suka!) | **Rp 675 rb (6%)** |
| **HAN RIVER 4-in-1** | Tidak muncul | **Rp 497 rb (5%)**, 2 unit |

**Bacaan:**
1. **82% tayangan Anda berasal dari SKU yang hari itu tidak menghasilkan rupiah.** Ini bukan "kurang konten" —
   ini **konten yang salah sasaran**. Anda membakar kapasitas produksi untuk mesin cuci, sementara TV yang menjual
   hanya dapat porsi kecil dari tayangan.
2. **Suka bukan proksi penjualan.** SOSEKI punya 362 suka (peringkat #2 suka dari seluruh 1.068 konten) tetapi
   hanya 6% GMV. Konten TV dengan 85 suka menghasilkan 13× lebih banyak uang. **Likes mengukur rasa suka pada video,
   bukan niat membeli.**
3. **Konten TV Anda "under-posted".** Produk dengan kontribusi pendapatan terbesar justru yang paling sedikit
   dipromosikan. Ini peluang termurah yang Anda punya: tambah konten TV, bukan tambah konten mesin cuci.

---

## 3. Metrik baru yang harus jadi kompas: **GMV per 1.000 tayangan**

Bagi GMV dengan tayangan — inilah angka yang menjembatani konten ke uang.

| Metrik | Nilai | Cara baca |
|---|---:|---|
| GMV per 1.000 tayangan | **≈ Rp 71.819** | Tiap 1.000 orang yang menonton, lahir ~Rp 72 rb penjualan |
| Tayangan per unit terjual | **≈ 25.000** | Perlu ~25 rb tayangan untuk 1 unit (rata-rata semua SKU) |
| AOV | **Rp 1.795.467** | Nilai order tinggi → tidak butuh banyak order |
| Unit per hari | **6** | Volume kecil, nilai besar |

*Indikatif*: pembagi tayangan memakai 150 rb tayangan top-10 28 hari, sedangkan GMV hanya 1 hari.
Angka sebenarnya bisa **lebih baik** (karena total tayangan > 150 rb) atau **lebih buruk** (kalau hari ini hari bagus).

**Mengapa metrik ini penting untuk Anda:** dengan AOV Rp 1,8 juta, **10 order/bulan sudah Rp 18 juta**.
Anda tidak perlu viral. Anda perlu **tayangan yang tepat sasaran**, bukan tayangan terbanyak.
Ini membalik seluruh strategi "30 VT/hari".

---

## 4. Segmentasi yang muncul dari data: 3 kelas produk, 3 strategi berbeda

| Kelas | Contoh dari data Anda | Harga | Perilaku | Strategi konten |
|---|---|---|---|---|
| **A. Tiket besar** | TV Xiaomi 55/43, COOCAA 32 | Rp 1,7–5,2 jt | Sedikit unit, GMV besar. Butuh keyakinan & perbandingan | **Perbandingan & spesifikasi detail**, retarget audiens yang sudah menonton, checklist "cara pilih TV" |
| **B. Tiket menengah** | SOSEKI Soy Milk Maker, mesin cuci Samsung | Rp 0,7–3 jt | Tayangan tinggi, konversi rendah (butuh bukti) | **Demo fungsi + testimoni + garansi**, CTA "cek stok", video problem→solusi |
| **C. Tiket kecil / set** | HAN RIVER 4-in-1 (Rp 249 rb) | < Rp 500 rb | 2 unit/hari, keputusan cepat | **Volume + bundling + promo impulse**, 1 hook 3 detik, langsung ke keranjang |

**Mesin cuci Samsung jatuh di kelas B dan gagal.** 123 rb tayangan tanpa satu pun penjualan hari itu =
kontennya kemungkinan hanya menampilkan spesifikasi, tanpa bukti sosial, tanpa perbandingan harga,
tanpa alasan "beli sekarang". Ini hipotesis yang harus diuji, bukan kesimpulan final — lihat §6.

---

## 5. Yang berubah dari rekomendasi sebelumnya

| Sebelumnya saya bilang | Setelah data GMV | Alasan |
|---|---|---|
| "Kurangi volume, tambah CTA" | **Tetap**, tapi tambah: **alokasikan ulang produk** — pindahkan porsi konten mesin cuci ke TV | 82% tayangan → 0 rupiah |
| "Diversifikasi karena 82% tayangan 1 SKU" | **Berubah arah**: diversifikasi **pendapatan**, bukan tayangan. Sekarang 1 SKU = 48% GMV | Konsentrasi risiko ada di GMV (TV), bukan di tayangan |
| "Bangun atribusi order sendiri" | **Batalkan**. Platform **sudah** memberi *GMV teratribusi*. Aplikasi cukup **mengimpor** angka ini | Menghindari kerja berat & asumsi yang bisa salah |
| "Target = omzet per konten" | **Tetap**, dan sekarang ada pembanding nyata: **GMV per 1.000 tayangan ≈ Rp 71.819** | Bisa langsung dipakai sebagai baseline |
| "Tambah 5 turunan dari konten pemenang tayangan" | **Ganti**: turunkan dari **konten pemenang GMV** (TV), bukan pemenang *like* | Kasur 848 suka ≠ TV 85 suka |

---

## 6. Uji yang harus dijalankan minggu ini (murah, 7 hari)

**Uji 1 — Mesin cuci: kenapa 123 rb tayangan → 0 rupiah?**
Buat 3 konten mesin cuci dengan 3 hipotesis berbeda di 3 akun:
- H1 *Tidak ada alasan beli*: tambahkan perbandingan harga vs kapasitas + garansi + cicilan.
- H2 *Audiens salah*: ganti angle ke ibu rumah tangga dengan masalah spesifik (bau apek, air keras, cucian banyak).
- H3 *Tidak ada jalur beli*: pasang CTA keranjang + sebut harga di 3 detik pertama.
Ukur: klik produk & GMV teratribusi (bukan tayangan).

**Uji 2 — TV: seberapa banyak ruang yang tersisa?**
Naikkan konten TV dari ~1/pekan menjadi 3/pekan (Xiaomi 55, 43, COOCAA 32). Kalau GMV naik tanpa tayangan naik banyak → berarti TV memang *supply-constrained*, dan seluruh planner harus diubah.

**Uji 3 — Kelas C: apakah volume benar-benar bekerja?**
HAN RIVER 2 unit/hari dengan harga Rp 249 rb. Uji 10 konten/hari selama 3 hari. Kalau unit tidak naik, hentikan -
jangan buang kuota konten untuk produk yang tidak elastis.

---

## 7. Risiko yang langsung terlihat

1. **Ketergantungan pada TV.** 73% GMV dari 3 unit TV. Stok habis atau harga naik → sebulan bisa jatuh.
2. **Sampel 1 hari.** Jangan ambil keputusan struktural dari 6 order. Butuh minimal 14–28 hari.
   **Prioritas nomor satu sekarang: ekspor GMV teratribusi harian per produk.**
3. **Atribusi platform bukan kebenaran mutlak.** "Teratribusi" artinya platform mengaitkan order ke konten
   dalam jendela tertentu (biasanya 7 hari) — order bisa juga terjadi dari pencarian/iklan. Perlu dicek
   apakah ada penjualan non-konten, supaya Anda tidak mengkredit konten untuk penjualan yang terjadi tanpa konten.
4. **Produk murah butuh volume, produk mahal butuh keyakinan** — satu strategi konten untuk keduanya akan gagal
   di salah satu sisi.

---

## 8. Data yang sekarang paling mendesak (berubah dari review pertama)

**Naik peringkat jadi WAJIB #1** (sebelum ekspor statistik konten):
1. **Ekspor GMV teratribusi harian per produk, 30–90 hari** — dari halaman yang sama dengan screenshot ini.
2. **Ekspor unit terjual per produk** (untuk hitung AOV & elastisitas harga).
3. **Ekspor daftar konten + GMV teratribusi per konten** (kalau tersedia di tab konten) — ini yang memungkinkan
   menjawab "video mana yang menjual", bukan hanya "produk mana yang menjual".

Tanpa #3, aplikasi tetap bisa menampilkan GMV per produk; dengan #3, aplikasi bisa menilai **kualitas kreatif**.
