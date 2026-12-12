# Review Data & Kinerja Konten — "KONTEN PLANNER 2026 Nofiati Ayu"

> Dokumen ini adalah hasil pembacaan mendalam atas 1 file perencanaan (`.xlsx`) + 3 tangkapan layar statistik,
> lalu diterjemahkan menjadi diagnosis, angka, dan rekomendasi.
> Semua angka di bawah adalah angka yang **benar-benar terlihat** di sumber — bukan estimasi pasar.
> Bagian yang tidak bisa dipastikan saya tandai **[perlu konfirmasi]**.

Tanggal review: 12 Desember 2026
Sumber:
1. `KONTEN PLANNER 2026 Nofiati Ayu.xlsx` (50 KB, 3 sheet: `jadwal upload`, `AKUN FLOW`, `Sheet1`)
2. Screenshot daftar **Postingan** (1.068 konten, halaman pertama)
3. Screenshot **Postingan terpopuler Anda — 7 hari terakhir**
4. Screenshot **Postingan terpopuler Anda — 28 hari terakhir**
5. Screenshot **Postingan terpopuler Anda — 60 hari terakhir**
6. Screenshot **Daftar produk — GMV Teratribusi**, "Hari Ini", 12 Des 2026 (analisis lengkap: `docs/04-analisis-pendapatan.md`)

---

## 1. Ringkasan eksekutif (5 hal terpenting)

| # | Temuan | Dampak |
|---|--------|--------|
| 1 | **Volume konten sangat besar (1.068 postingan), tetapi percakapan hampir nol.** Di sampel 15 postingan: 2.568 suka vs **10 komentar**. Artinya 1 komentar per 257 suka. | Konten berfungsi sebagai *billboard*, bukan *social commerce*. Tidak ada bahan bakar untuk algoritma (komentar/simpan/share) dan tidak ada bukti sosial yang mendorong pembelian. |
| 2 | **Tayangan top-10 didominasi 1 SKU.** Dari 10 konten teratas 28 hari, **8 di antaranya Samsung Mesin Cuci WABOH42** = 123 rb dari 150 rb tayangan (≈82%). | Ketergantungan ekstrem pada satu produk & satu akun. Kalau SKU ini berhenti/kena masalah stok, performa keseluruhan runtuh. |
| 3 | **Rencana upload 30 video/hari di 51 slot jam tidak pernah terwujud.** Realisasi harian di sheet hanya **0–12 konten/hari**, banyak hari berisi **0** dan kosong total April–Juni. | Planner saat ini mengukur *niat*, bukan *eksekusi*, dan tidak terhubung ke hasil. Rencana jadi beban administratif, bukan alat keputusan. |
| 4 | **Tidak ada satupun kolom hasil** (tayangan, suka, komentar, klik, order, omzet) di planner. | Tidak ada umpan balik. Anda tidak bisa tahu format/hook/produk mana yang harus diperbanyak dan mana yang harus dihentikan — padahal inilah inti "meningkatkan penjualan". |
| 5 | **Tayangan dan pendapatan bergerak berlawanan arah.** Samsung WABOH42 = **82% tayangan**, tetapi **Rp 0 GMV** hari ini. Sementara **3 unit TV = 73% GMV (Rp 9,6 jt dari Rp 10,77 jt)** dengan tayangan jauh lebih kecil. | Anda memproduksi konten untuk produk yang tidak menjual, dan kurang memproduksi untuk produk yang menjual. Ini kebocoran terbesar, dan paling mudah diperbaiki. |
| 6 | **Struktur data tidak bisa dianalisis mesin.** Nama produk bercampur ID angka marketplace, tanggal tersimpan sebagai timestamp, catatan bebas ("terlaris 3", "TOKOPEDIA", "8, 22"), sel gabungan di `AKUN FLOW`. | Setiap analisis masih manual. Ini alasan utama aplikasi perlu dibangun di atas **master data yang dinormalisasi**, bukan spreadsheet. |

**Kesimpulan satu kalimat:** masalah utama Anda bukan kekurangan konten — Anda sudah punya 1.068 konten
dan **sudah menghasilkan uang** (Rp 10,77 juta dalam satu hari, 6 unit, AOV Rp 1,8 juta).
Masalahnya adalah **konten Anda diarahkan ke produk yang salah**, dan **tidak ada sistem yang menghubungkan
rencana → eksekusi → hasil → keputusan**, sehingga kerja besar itu tidak bisa dipelajari, tidak bisa diulang,
dan tidak bisa diperbesar.

> **Namun harapan harus dikalibrasi dengan data reward** (`docs/05`): 30 hari terakhir Anda menerima
> **Rp 1.567.180 komisi (± Rp 52 rb/hari, ± 12,5 order/bulan)**. AOV besar **tidak** otomatis berarti pendapatan besar —
> volume ordernya masih sangat rendah. Jadi targetnya bukan "10–20 order", tetapi **nilai order & komisi per konten
> yang lebih tinggi**, plus **membuka aliran pendapatan kedua** (100% pendapatan saat ini dari satu program).

---

## 2. Apa isi file perencanaan

### 2.1 Sheet `jadwal upload` — grid tanggal × jam

- Konsep tertulis di pojok kiri atas: **"konsep 30 VT/hari 15 produk"**.
- Tabel berbentuk **51 kolom slot jam** (00.30, 01.30, 04.00, 04.45, 05.00, 05.30, 06.00 … 23.40, 23.55)
  dengan baris = tanggal, isi sel = **nomor produk** (1–29), kolom `JML` = jumlah per hari.
- Blok tanggal yang terisi: **25–31 Maret 2026**, **1–8 April 2026**, **1–7 Mei 2026** (semua 0),
  lalu **1 Juli 2026 dan seterusnya** (blok paling aktif).
- **9 April – 30 Juni 2026 kosong** (≈3 bulan tanpa rencana).

**Yang bisa disimpulkan langsung:**

1. **Target vs realisasi jauh.** Konsep 30 VT/hari, realisasi maksimum yang tercatat 12/hari; mediannya 1–6.
2. **Kolom `JML` tidak konsisten.** Maret/April: `JML` = hitungan nyata (1,3,6). Juli: `JML` naik monoton
   1,1,1,3,5,5,6,6,7,7,8,8,8,9,10,11,12,12,12 → pola ini lebih mirip **nomor urut/akumulasi** daripada jumlah upload harian.
   Artinya angka produktivitas yang Anda lihat di sheet **tidak bisa dipercaya**.
3. **Produk yang direncanakan 29, bukan 15.** Sheet berisi daftar produk bernomor 1–29 (TV Xiaomi 32/43, Samsung TV,
   mesin cuci Samsung 7KG/9KG/AQUA, kasur spring bed Mosswood/Inovic/IDEAL/Avenco, kursi gaming GTGaming/JOLEE/VeloMax,
   kompor tanam ADVANCE/Tecstar, PALOMA smart lock, OUBEISI TV, treadmill Bodimax, blender Okayama, stand mixer Ecohome,
   lemari Pandora, rak piring FOGFIT, dll). Konsep "15 produk" sudah tidak match dengan daftar aktual.
4. **Slot jam 00.30 / 01.30 / 04.00 / 04.45** praktis tidak punya audiens belanja. Sekitar 20 dari 51 slot berada
   di luar jam tayang wajar. Slot ini hanya masuk akal kalau tujuannya "mengejar jumlah", bukan "mengejar orang".
5. **Produk diberi ID marketplace di sheet** (contoh `1729699995673330963`, `1729603331279456869`, `1731979012547577507`)
   dan catatan peringkat best-seller (`terlaris 3`, `terlaris 19`). Ini bahan bagus — tapi tercampur di kolom yang sama
   dengan nama produk, sehingga tidak bisa di-*join* otomatis.
6. Beberapa baris punya angka tambahan tak jelas (`19`, `8, 22`, `20`, `5, 6`, `13`, `9, 13, 15`, `TOKOPEDIA`).
   Kemungkinan: jumlah akun pengupload / nomor slot / status kanal. **[perlu konfirmasi]**

### 2.2 Sheet `AKUN FLOW` — peta akun × brand

- **±12 akun** terdaftar (campuran email & username): `markonahlegends`, `nusadwijantra`, `FADHIEL2009`,
  `FADILBINMADISA`, `FADILMUSIKENJOY`, `FADILYOUTUBER`, `AMIRACAN2025`, `FADILTIKTOKERS26`,
  `SALMANAZIZISTHI18`, `thismaniasports`, `hawaamira2022`, `wnwtshirt`.
- **±18 label brand/SKU** tersebar di 3 kolom: MOSSWOOD C1, MOSSWOOD S1, BEANBAG, POPSOFA, NOVILLA ICEMINT,
  COOCAA 32, DIORAMA PANTAI, GIETIN, XIAOMI 43, XIAOMI 32, AQUA KULKAS 2 PINTU, OUBEISI 21, MAYBELLINE,
  PHILIPS RICE COOKER, HANASUI, HEYXI, GLAMERA, NAMA LIPS.
- **Formatnya rawan:** sebagian akun tanpa brand, urutan brand tidak konsisten antar baris, ada sel gabungan.
  Tidak ada kolom: status akun, follower, niche, PIC, tanggal mulai, performa, atau risiko.
- **Implikasi:** Anda menjalankan operasi **multi-akun (≈12) × multi-brand (≈18)**, tetapi tidak ada satu tempat pun
  yang menyimpan "akun mana menjual produk apa, dengan hasil berapa". Ini celah terbesar untuk naik penjualan,
  karena di model multi-akun, **distribusi akun-lah yang menentukan jangkauan**, bukan jumlah upload.

### 2.3 Screenshot statistik — angka yang terekam

**A. Daftar postingan (1.068 konten total)**

| Konten | Suka | Komentar |
|---|---:|---:|
| Kasur Busa Inoac D23 120×200 (Garansi 10 Tahun) | **848** | 3 |
| SOSEKI Transparan Soy Milk Maker 1.0L | 362 | 3 |
| PACHE Bracket Standing TV 32–75" | 265 | 0 |
| [BISA PayLater & COD] Kasur Pagar Mosswood S1 20cm | 251 | 2 |
| Xiaomi TV A Pro 43 QLED | 235 | 0 |
| HITCH VIO Wet & Dry Vacuum Blower | 201 | 2 |
| SOSEKI Soy Milk Maker 0.6–1.0L | 133 | 0 |
| JANGAN LEWATKAN PROMO GUNUNG 12.12 | 93 | 0 |
| Xiaomi TV A 43" FHD 2026 | 89 | 0 |
| Xiaomi TV A Pro 55" | 85 | 0 |
| TV 32" Xiaomi Google TV A 32 2026 | 51 | 0 |
| TV 32" Samsung promo 12.12 | 31 | 0 |
| Samsung Mesin Cuci WABOH42 | 28 | 0 |
| PROMO + [COD] Kasur lipat | 25 | 0 |
| Kasur Lantai Busa Mixta Top Tunggal | 5 | 0 |
| **Total sampel 15 konten** | **2.568** | **10** |

- Rasio: **1 komentar per 257 suka** (0,39%). Untuk kategori home-living/furniture, komentar biasanya jadi
  sinyal minat beli paling kuat ("berapa? ukuran? bisa COD?"). Nolnya komentar = **tidak ada CTA yang memancing tanya**.
- Likes tertinggi (848) justru bukan konten dengan tayangan tertinggi → **like ≠ reach, dan reach ≠ jual**.
  Ini bukti bahwa metrik yang Anda lihat sekarang belum cukup untuk mengambil keputusan.

**B. Top-10 tayangan 7 hari** — 23K, 15K, 9.8K, 7K, 5.8K, 1.6K, 1.6K, 1.5K, 1.4K, 1.2K (**≈67,9 rb tayangan** dari 10 konten).
Konten #1 baru diposting **5 jam** lalu (23K tayangan / 24K total) → **92% tayangannya terjadi di 5 jam pertama**.

**C. Top-10 tayangan 28 hari** — 27K, 23K, 17K, 15K, 15K, 12K, 12K, 12K, 9.8K, 7.2K (**≈150 rb**).

- **8 dari 10 = Samsung Mesin Cuci WABOH42 (judul hampir identik)** → 123 rb tayangan (≈82%).
- Hanya 3 brand lain yang muncul: Kasur Busa Mixta, Xiaomi Air Purifier, dan variannya sendiri.
- Umur postingan: 5 jam, 1 minggu, 2 minggu, 3 minggu, 4 bulan. Artinya **algoritma masih memberi ruang ke konten baru**,
  tetapi konten baru itu hampir selalu produk yang sama.

**D. Top-10 tayangan 60 hari** — 12K, 46K, 27K, 23K, 15K, 15K, 12K, 12K, 12K, 9.8K (**≈184 rb**).

- **Samsung 32" HD TV iB501 (12K/12K, 1 bulan lalu)** jadi #1 pada jendela ini → ada sinyal produk TV bekerja pada jangka lebih panjang.
- **Kasur Busa Mixta Top Tunggal: 46K dalam 60 hari dari total 69K seumur hidup, padahal diposting 4 bulan lalu**
  → **67% tayangannya datang setelah umur 2 bulan**. Ini **evergreen**, aset yang masih "menghasilkan" tanpa kerja baru.
- Sebagian besar sisa daftar tetap Samsung Mesin Cuci → konfirmasi ketergantungan 1 SKU.

> Catatan metodologis: urutan pada tampilan 60 hari tidak konsisten dengan nilai kolomnya (46K ada di bawah 12K).
> Tampilan platform **tidak menyediakan** deret waktu, retensi, sumber trafik, atau atribusi order.
> Karena itu, angka ini hanya bisa dipakai sebagai indikasi — bukan sebagai *dashboard*.

---

### 2.4 Screenshot GMV Teratribusi — sinyal pendapatan pertama

> Detail lengkap di `docs/04-analisis-pendapatan.md`. Ringkasnya:

**Hari ini (12 Des 2026), 6 unit, Rp 10.772.800:**

| Produk | GMV | Unit | Porsi |
|---|---:|---:|---:|
| Xiaomi TV A Pro 55 2026 | Rp 5.200.000 | 1 | 48% |
| Xiaomi TV A 43" FHD 2026 | Rp 2.700.000 | 1 | 25% |
| COOCAA 32" HD | Rp 1.700.000 | 1 | 16% |
| SOSEKI Soy Milk Maker | Rp 675.400 | 1 | 6% |
| HAN RIVER 4-in-1 Set | Rp 497.400 | 2 | 5% |

**Kontradiksi kunci:** SKU dengan **82% tayangan** (Samsung WABOH42) **tidak menghasilkan satu rupiah pun**;
**73% GMV datang dari 3 unit TV** yang hampir tidak terlihat di daftar tayangan.
Derivasi: **GMV per 1.000 tayangan ≈ Rp 71.819**, **~25.000 tayangan per unit**, AOV **Rp 1.795.467**.

**Implikasi langsung:** alokasi produk di planner jauh lebih penting daripada jumlah upload.
Kalau 30% konten mesin cuci dipindah ke TV, Anda tidak menambah biaya produksi — hanya memindahkan tenaga
ke arah yang sudah terbukti membayar.

## 3. Diagnosis: mengapa hasil belum optimal

### 3.1 Masalah strategi konten
0. **Alokasi produk meleset (akar masalah).** 82% tayangan diarahkan ke Samsung WABOH42 yang menghasilkan
   **Rp 0**, sementara 3 TV yang menyumbang **73% GMV** hanya mendapat porsi konten kecil. Ini bukan masalah
   kualitas kreatif — ini **masalah keputusan "produk apa yang dipromosikan"**. Selama alokasi ini tidak berubah,
   menambah konten hanya menambah tayangan yang tidak dibayar.
1. **Strategi "kejar jumlah", bukan "kejar sinyal".** 51 slot/hari & 12 akun dipakai untuk menyebar judul yang sama.
   Yang bertambah hanya tayangan, bukan permintaan.
2. **Judul = daftar spesifikasi, bukan hook.** Contoh nyata: *"Samsung Mesin Cuci WABOH42SWSE Deskipri produk WABO Top…"*.
   Judul dipotong oleh tampilan (terlihat "…") sehingga **value proposition tidak pernah terbaca**.
   Sebaliknya, judul ber-hook (`JANGAN SALAH BELI…`, `PROMO GANTUNG…`) menembus 9,8K tayangan dalam 6 jam dengan
   postingan yang jauh lebih sedikit → **hook bekerja, dan itu bisa direplikasi**.
3. **Tidak ada CTA.** Semua konten dengan 0 komentar. Tidak ada pertanyaan pemicu, tidak ada "komen ukuran kamar",
   tidak ada "cek harga di keranjang kuning".
4. **Duplikasi lintas akun.** 8 dari 10 konten teratas adalah produk & judul yang sama. Di mata platform ini
   konten duplikat; di mata pembeli ini *spam*. Risiko: jangkauan diturunkan & akun kena limit.
5. **Portofolio terlalu lebar (29 produk) dengan bukti sangat sempit (1 produk juara).**
   Tidak ada keputusan eksplisit: mana yang *dipelihara*, mana yang *dipensiunkan*.

### 3.2 Masalah data & proses
| # | Masalah | Bukti | Akibat |
|---|---------|-------|--------|
| 1 | Tidak ada metrik hasil di planner | Hanya ada slot & nomor produk | Tidak bisa evaluasi |
| 2 | `JML` tidak valid | Juli: 1→12 monoton | Produktivitas salah lapor |
| 3 | Tanggal = timestamp penuh | `2026-03-25 00:00:00` | Tidak bisa filter/pivot cepat |
| 4 | Nama & ID produk tercampur | nama + `1729699995673330963` | Tidak bisa join ke order |
| 5 | Catatan bebas | `terlaris 3`, `TOKOPEDIA`, `8, 22` | Tidak terhitung |
| 6 | `AKUN FLOW` tanpa struktur | kolom brand tidak konsisten | Tidak bisa evaluasi per akun |
| 7 | Kalender kosong 3 bulan | 9 Apr – 30 Jun kosong | Perencanaan putus, eksekusi dadakan |
| 8 | Ambang jam tidak berbasis data | 20/51 slot di jam mati | Tenaga habis di jam salah |

**Inti persoalan:** setiap keputusan konten saat ini diambil dari *perasaan* dan *tangkapan layar*, bukan dari
satu sumber kebenaran. Selama itu terjadi, menambah konten hanya menambah biaya.

---

## 4. Quick wins 14 hari (tanpa menunggu aplikasi)

0. **Realokasi produk (efek tercepat, tanpa biaya).** Pindahkan **30–40% slot konten** dari mesin cuci
   (82% tayangan, Rp 0 GMV) ke **TV Xiaomi 55/43 & COOCAA 32** (73% GMV). Bukan menambah total konten —
   hanya menukar target. Ini satu keputusan yang bisa mengubah pendapatan lebih besar daripada 1.000 konten tambahan.
1. **Turunkan volume, naikkan kualitas sinyal.** Dari 30/hari → **6–10/hari/akun**, tetapi setiap konten wajib punya:
   hook 3 detik + 1 pertanyaan pemicu komentar + 1 CTA keranjang. Target: komentar naik 5×, bukan tayangan.
2. **Buat "3 pilar konten"**: (a) *Problem→Solusi* untuk kasur/spring bed, (b) *Perbandingan* untuk TV/mesin cuci,
   (c) *Demo/Unboxing* untuk alat rumah tangga kecil. Hentikan konten yang hanya menempel judul produk.
3. **Pensiunkan 51 slot statis.** Pakai 3 jendela dari data Anda sendiri: **11.00–14.00, 18.00–21.00, 21.00–23.00**.
   Cek tiap minggu dengan angka, bukan asumsi.
4. **Aturan anti-duplikat:** 1 konten = 1 akun = 1 angle berbeda. Klaim angle di sheet (`angle`), bukan nomor produk saja.
5. **Mulai catat 1 baris = 1 konten** dengan kolom: tanggal, jam, akun, SKU, angle, hook, format, link, tayangan H+1/H+7,
   suka, komentar, klik, order, omzet.
6. **Beri label pada 2 pemenang evergreen** (Kasur Busa Mixta, Samsung 32" TV) dan **buat 5 turunan** dari masing-masing
   (beda angle, beda akun) — bukan repost identik.
7. **Ukur dengan GMV per 1.000 tayangan, bukan tayangan.** Baseline Anda hari ini **≈ Rp 71.819**. Setiap SKU
   dan setiap akun harus punya angka ini. Konten yang tayangannya besar tapi GMV-nya nol adalah **biaya**, bukan aset.
8. **Bereskan master data**: 1 sheet `PRODUK` (SKU, nama kanonik, brand, harga, ID Tokopedia/Shopee/TikTok), 1 sheet
   `AKUN` (username, platform, brand, PIC, status). Planner hanya *mengacu* ke dua sheet itu.

---

## 5. Kerangka ukur yang harus dipakai (bukan sekadar tayangan)

| Lapis | Metrik | Kenapa penting |
|-------|--------|----------------|
| **Distribusi** | Tayangan, jangkauan akun, jumlah konten terbit, on-time rate | Apakah rencana benar-benar jalan |
| **Resonansi** | Suka, komentar, simpan, share, **comment rate**, **save rate** | Apakah konten menarik, bukan hanya tampil |
| **Intent** | Klik produk, tambah keranjang, chat masuk | Apakah konten mendorong niat beli |
| **Konversi** | Order, omzet, AOV, **omzet per konten**, **omzet per akun** | Apakah konten menghasilkan uang |
| **Efisiensi** | Tayangan per konten, omzet per jam kerja, biaya per order | Apakah layak diperbesar |
| **Keberlanjutan** | Evergreen index (tayangan hari 30–60 ÷ hari 0–7), decay rate | Apakah aset tetap bekerja |

**Skor Konten (usulan, 0–100):** `0,25×reach relatif + 0,20×engagement rate relatif + 0,20×intent + 0,35×GMV`,
dinormalisasi terhadap median akun & format pada periode yang sama.
Porsi GMV sengaja paling besar — data hari ini membuktikan tayangan tinggi bisa bernilai Rp 0. Tujuannya: **membandingkan apel dengan apel**,
sesuatu yang tidak mungkin dilakukan dengan tangkapan layar.

---

## 6. Data yang perlu Anda siapkan agar aplikasi langsung berguna

**Wajib — urutan prioritas berubah setelah data GMV masuk:**
1. **Export GMV teratribusi harian per produk, 30–90 hari** (halaman yang sama dengan lampiran 5).
   Ini sekarang **paling mendesak**, karena tanpa deret waktu kita tidak bisa memisahkan kebetulan dari pola.
2. Export **unit terjual per produk** (untuk AOV & elastisitas harga).
3. Export **daftar konten + metrik** (tayangan, suka, komentar, tanggal posting, akun) — minimal 90 hari.
4. Export **GMV teratribusi per konten** (kalau tersedia) — ini yang membedakan "produk mana yang menjual" dari
   "video mana yang menjual". Nilainya paling tinggi untuk keputusan kreatif.
5. Export **produk** (SKU, nama, harga, stok, link) per kanal.

**Sangat membantu:**
4. Daftar akun resmi + status (aktif/limit/baru) & follower.
5. Jadwal live/affiliate & budget iklan (kalau ada) supaya tidak salah menyimpulkan organik.
6. Arah kategori 2027: mana brand yang mau diperbesar.

**Yang tidak perlu sekarang:** scraping otomatis penuh. Mulai dari **impor CSV manual** (aman, cepat, tanpa risiko ToS),
lalu naik ke API/otomasi setelah alurnya terbukti.

---

## 7. Rekomendasi keputusan

0. **Setujui realokasi produk**: kurangi porsi konten mesin cuci (82% tayangan, Rp 0 GMV), naikkan TV
   (73% GMV). Tanpa ini, semua pekerjaan lain hanya memperbaiki kemasan dari alokasi yang salah.
1. **Setujui bahwa target utama berubah** dari "jumlah upload" menjadi **"omzet per konten & per akun"**.
2. **Bangun 1 aplikasi internal** (bukan 5 spreadsheet) dengan urutan: Master Data → Kalender → Impor Statistik →
   Skor Konten → Riset & Rekomendasi → Atribusi Penjualan.
3. **Jalankan 4 minggu baseline** dengan pola baru (volume turun, CTA wajib, anti-duplikat) agar aplikasi punya
   pembanding "sebelum vs sesudah" yang jujur.

Rincian aplikasinya ada di `docs/02-blueprint-aplikasi.md`, skema database di `docs/03-skema-database.sql`,
dan pratinjau tampilan di `mockup/index.html`.
