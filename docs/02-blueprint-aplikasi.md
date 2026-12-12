# Blueprint Aplikasi — "KontenOps" (Manajemen Konten, Statistik, Riset & Penjualan)

Satu aplikasi web untuk menggantikan `KONTEN PLANNER 2026` + tangkapan layar statistik.
Fokus: **rencana → eksekusi → hasil → keputusan**, dengan penjualan sebagai garis akhir.

---

## 1. Prinsip desain

1. **Satu baris = satu konten.** Tidak ada sel gabungan, tidak ada catatan bebas yang tidak bisa dihitung.
2. **Ketat soal input, bukan impor otomatis.** Data hanya tersedia dari **TikTok Affiliate** dan diakses lewat **PC** —
   tidak ada export/API. Karena itu modul input dirancang **secepat mungkin diisi manual**: tempel tabel dari clipboard
   (utama), form manual (cadangan), OCR screenshot (bantuan). Lihat `docs/06-strategi-data-input.md`.
3. **Bandingkan yang layak dibandingkan.** Skor dinormalisasi per akun, format, dan umur konten.
4. **Setiap layar harus bisa menjawab satu keputusan** ("perbanyak apa?", "hentikan apa?", "akun mana?", "jam berapa?").
5. **Pendapatan sebagai metrik pertama, bukan tayangan.** Setiap layar menampilkan GMV per 1.000 tayangan,
   bukan hanya reach. Data menunjukkan tayangan tinggi bisa bernilai Rp 0.
6. **Margin per konten, bukan tayangan.** Setiap konten punya 3 angka: komisi yang dihasilkan, biaya produksi, margin.
   Tanpa ini, 1.068 konten tidak bisa dinyatakan untung atau rugi.
7. **Multi-akun & multi-brand sejak awal** — 12 akun dan 18 brand Anda adalah aset utama, bukan detail teknis.

---

## 2. Peta modul (7 modul inti + 2 pendukung)

```
┌──────────────────────────────────────────────────────────────────────┐
│ 1. DASHBOARD        Ringkasan harian: target vs realisasi, alert      │
├──────────────────────────────────────────────────────────────────────┤
│ 2. MASTER DATA      Produk · Akun · Brand · Kanal · Kategori          │
├──────────────────────────────────────────────────────────────────────┤
│ 3. PLANNER          Kalender konten (angle, hook, PIC, status)        │
├──────────────────────────────────────────────────────────────────────┤
│ 4. KONTEN           Arsip 1.068+ konten + metrik per konten           │
├──────────────────────────────────────────────────────────────────────┤
│ 5. STATISTIK        Import CSV · grafik · bandingkan periode/akun     │
├──────────────────────────────────────────────────────────────────────┤
│ 6. RISET            Rekomendasi angle/hook/jam/akun + winning library │
├──────────────────────────────────────────────────────────────────────┤
│ 7. PENDAPATAN       Komisi/reward · margin per konten · aliran kanal  │
├──────────────────────────────────────────────────────────────────────┤
│ A. LAPORAN          Ekspor PDF/Excel mingguan & bulanan               │
│ B. PENGATURAN       Tim & role, target, integrasi, audit log          │
└──────────────────────────────────────────────────────────────────────┘
```

---

## 3. Detail tiap modul

### 3.1 Dashboard
- **Kartu KPI**: **GMV hari ini + GMV per 1.000 tayangan** (metrik utama), konten terbit vs target, tayangan 7/28 hari,
  komentar, unit terjual, AOV.
- **Kartu "Kebocoran"**: SKU dengan tayangan besar tetapi GMV nol/kecil (contoh nyata: 82% tayangan → Rp 0).
- **Target vs realisasi** per akun (bar) — langsung memperlihatkan gap seperti di sheet Anda (target 30, realisasi 0–12).
- **Alert otomatis**: konten telat tayang; konten 0 tayangan setelah 24 jam; akun tidak upload 2 hari;
  SKU >70% tayangan (risiko konsentrasi — kasus Samsung 82%); konten komentar 0 berturut-turut.
- **Feed "Peluang hari ini"**: 3 rekomendasi siap eksekusi (lihat modul Riset).

### 3.2 Master Data
- **Produk**: SKU internal, nama kanonik, brand, kategori, harga, HPP opsional, stok, ID marketplace per kanal
  (inilah tempat ID seperti `1729699995673330963` hidup — bukan di judul), status (aktif/pensiun/unggulan).
- **Akun**: username, platform (TikTok/Shop/IG), brand yang dijual, PIC, follower, status (aktif/limit/baru), tanggal mulai.
- **Brand & Kategori** sebagai tabel, bukan kolom di `AKUN FLOW`.
- **Import wizard**: unggah file lama → deteksi duplikat → saran penggabungan nama. Riwayat perubahan tersimpan.

### 3.3 Planner (pengganti `jadwal upload`)
- **Kalender mingguan/bulanan**, drag & drop; setiap kartu konten punya: tanggal, jam, akun, produk, **angle**, **hook**,
  format (VT/foto/carousel), PIC, status (`draft → produksi → review → siap → tayang → arsip`).
- **Validasi otomatis**: bentrok akun+jam, duplikat produk+angle dalam 7 hari, jam di luar jendela optimal,
  jumlah konten > kapasitas PIC.
- **Template pilar konten** (Problem→Solusi / Perbandingan / Demo / Promo / Testimoni) supaya tidak kembali ke "judul spesifikasi".
- **Tampilan "kapasitas"**: berapa konten realistis per hari berdasarkan 4 minggu terakhir — mengganti konsep 30 VT/hari
  yang tidak pernah tercapai dengan angka yang bisa dipenuhi.

### 3.4 Konten (arsip)
- Tabel semua konten (1.068+), filter: akun, brand, SKU, format, angle, periode, status, performa.
- **Kartu konten** berisi metrik per umur: H+1, H+3, H+7, H+30, H+60 (menangkap fenomena evergreen
  Kasur Busa Mixta: 46K dari 69K muncul setelah 2 bulan).
- **Perpustakaan pemenang (Winning Library)**: konten skor tertinggi dikunci, diberi catatan "kenapa menang",
  jadi bahan turunan (5 variasi) oleh tim.
- Tandai **duplikat lintas akun** secara otomatis (produk+hook mirip) dan beri status "perlu beda angle".

### 3.5 Statistik & Input Data
- **Input Data (inti, bukan tambahan)** — tiga jalur, semuanya dari PC:
  1. **Tempel tabel** dari clipboard (Ctrl+A/Ctrl+C di TikTok Affiliate → tempel → parser → verifikasi → simpan). *Jalur utama.*
  2. **Form manual ringkas** (dropdown produk bercari, Enter ke baris berikutnya). *Cadangan.*
  3. **OCR screenshot** → wajib dikoreksi sebelum simpan. *Bantuan, bukan kebenaran.*
- Setiap baris menyimpan **`input_mode`** (tempel/manual/ocr/csv) dan **`jenis_hari`** (biasa/event).
- **Indikator kelengkapan data**: "22 dari 30 hari terisi" — dashboard jujur, tidak berpura-pura punya sebulan penuh.
- **TIDAK dipakai**: bot/ekstensi login otomatis (risiko ketentuan platform vs manfaat kecil untuk ±15 baris/hari).
- **Grafik**: tren tayangan/engagement/omzet harian, per akun, per brand, per format, per jam tayang.
- **Heatmap jam × hari** — menjawab "11.00–14.00, 18.00–21.00, 21.00–23.00" dengan bukti dari data Anda sendiri,
  menggantikan 51 slot asumsi.
- **Perbandingan periode** (7/28/60 hari, WoW, MoM) dan **kontribusi konsentrasi** (berapa % tayangan berasal dari 1 SKU).
- **Anomali**: konten yang tiba-tiba naik/turun >2× median, akun yang engagement-nya jatuh.

### 3.6 Riset (mesin rekomendasi)
Bukan AI hype — ini aturan yang bisa dijelaskan:

| Rekomendasi | Aturan (contoh ambang, bisa diubah) |
|---|---|
| **Perbanyak** | Skor ≥ 75 & komentar ≥ median & umur ≥ 7 hari |
| **Turunkan** | Skor ≤ 30 & tayangan < 0,5× median akun setelah 3 hari |
| **Buat ulang angle** | Suka tinggi (>2× median) tetapi komentar 0 → CTA/hook tidak nyambung |
| **Rotasi akun** | Akun A jenuh pada SKU X (>60% konten 14 hari) → pindah ke akun B |
| **Jam tayang** | Slot dengan tayangan/ konten tertinggi 4 minggu terakhir |
| **Pensiun SKU** | 0 order dalam 60 hari meski tayangan di atas median |

- **Bank ide**: kumpulan hook yang menang (contoh nyata dari akun Anda: `JANGAN SALAH BELI…`, `JANGAN LEWATKAN PROMO…`,
  `PROMO GANTUNG 12.12…`) + template caption + checklist CTA.
- **Riset eksternal**: pantau kata kunci/kompetitor secara manual dulu (input link), otomatisasi belakangan.

### 3.7 Pendapatan: Reward, GMV & Margin  *(berubah setelah lampiran 5–8)*
- **Impor GMV teratribusi** dari platform (harian, per produk, per konten) — **jangan bangun model atribusi sendiri**.
  Platform sudah menghitungnya; aplikasi cukup menyimpan, membelah, dan membandingkan.
- **Kartu utama: GMV per 1.000 tayangan** per SKU, per akun, per format. Baseline terukur: **≈ Rp 71.819**.
- **Matriks Produk vs Konten** (inti modul): setiap SKU dipetakan ke kuadran —
  *tayangan tinggi + GMV tinggi* (pertahankan), *tayangan tinggi + GMV nol* (**realokasi** — kasus Samsung WABOH42),
  *tayangan rendah + GMV tinggi* (**perbesar** — kasus 3 unit TV), *rendah di keduanya* (pensiun).
- **AOV & elastisitas**: unit terjual, AOV, dan respons unit terhadap penambahan konten.
- **Peringatan otomatis**: SKU dengan porsi tayangan >X% tapi GMV <Y% → muncul di dashboard sebagai kebocoran.
- Kalau ekspor GMV per konten tidak tersedia, atribusi per konten **opsional** (lihat §7 MVP).

**Tambahan wajib setelah data reward masuk (`docs/05`):**
- **Tiga angka per konten**: `komisi_dihasilkan`, `biaya_produksi`, `margin`. Ini yang menggantikan skor kosmetik.
- **Pemisahan baseline vs event**: reward harian dipisah ke *hari biasa* dan *hari kampanye* (12.12, gajian, flash sale).
  Kurva Anda melonjak 8 Des lalu kembali datar — tanpa pemisahan ini, pertumbuhan terlihat lebih baik dari kenyataan.
- **Peta aliran pendapatan**: 10 kanal (TikTok Shop Kreator, Seller, LIVE, Creator Marketplace, Langganan, Hadiah Video,
  Insentif Game, Artis, Layanan+, …) dengan status *aktif / belum dicoba / tidak relevan*.
  Kondisi sekarang: **1 aktif, 9 nol** → dashboard menampilkan "ketergantungan 100% pada satu program" sebagai risiko utama.
- **Peringatan komisi**: porsi pendapatan dari 1 kanal >90% → alert.

### A. Laporan
- Laporan mingguan otomatis (PDF/Excel): ringkasan, top/bottom 10, rekomendasi, action items.
- Laporan brand & akun untuk meeting dengan pemilik brand.

### B. Pengaturan
- Role: Owner, Admin Konten, Kreator (hanya lihat jadwalnya), Analis (hanya baca), Finance (penjualan).
- Target per akun/bulan, jendela atribusi, ambang skor, jendela jam tayang.
- Audit log untuk setiap perubahan status & angka (penting karena datanya dipakai untuk keputusan uang).

---

## 4. Alur kerja harian (target: 15 menit/hari)

```
Pagi    : buka Dashboard → lihat 3 alert + 3 peluang → approve jadwal hari ini
Siang   : tim produksi jalan; PIC update status di Planner (1 klik)
Malam   : import CSV statistik (1 klik) → skor otomatis → tandai 2 pemenang & 1 yang dihentikan
Mingguan: buka Laporan → putuskan 5 konten perbanyak, 5 dihentikan, 3 eksperimen
```

---

## 5. Arsitektur teknis yang saya usulkan

**Pilihan A — tercepat & paling aman (rekomendasi awal)**
- Next.js (App Router) + Supabase (Postgres + Auth + Storage) + Vercel.
- Alasan: satu bahasa (TypeScript), auth & role siap pakai, RLS untuk keamanan multi-user, deploy tanpa server.
- Import: CSV parser → validasi → staging table → commit (bisa diulang tanpa duplikat).

**Catatan arsitektur karena batasan data:** jangan bangun integrasi marketplace. Semua usaha teknis diarahkan ke
**kecepatan input** (parser tempel-teks, form cepat, validasi nama produk). Satu-satunya "otomasi" yang layak adalah
pengurai clipboard — bukan koneksi API.

**Pilihan B — tanpa backend kustom**: Google Sheets sebagai sumber + Looker Studio untuk dashboard.
Cepat, tetapi tidak bisa menegakkan aturan data dan tidak nyaman untuk tim >3 orang. Cocok sebagai jembatan 1–2 bulan.

**Struktur data**: lihat `docs/03-skema-database.sql`.
**Status koneksi Supabase & Vercel** akan saya laporkan setelah saya cek; keduanya sudah Anda aktifkan di sesi ini.

---

## 6. Roadmap 6 minggu

| Minggu | Sprint | Hasil yang bisa dipakai |
|---|---|---|
| 1 | Master data + konten arsip | 12 akun, 18 brand, 29 produk bersih; 1.068 konten terimpor |
| 2 | Planner + kalender + role | Tim bisa merencanakan & update status tanpa spreadsheet |
| 3 | Input Data (tempel + form) + skor konten | Dashboard pertama; skor & ranking otomatis |
| 4 | Riset + rekomendasi + winning library | Daftar "perbanyak/hentikan/uji" mingguan |
| 5 | GMV teratribusi + matriks produk | GMV per 1.000 tayangan; kuadran tayangan vs pendapatan |
| 6 | Laporan + hardening + pelatihan | Laporan mingguan otomatis, tim mandiri |

Setelah 6 minggu: evaluasi 4 minggu baseline → putuskan otomasi API marketplace & AI caption.

---

## 7. Ruang lingkup MVP vs nanti

**MVP (wajib):** dashboard, master data, planner, arsip konten,
**Input Data (tempel-parse + form manual + OCR korektif) untuk reward & GMV teratribusi**,
skor konten, matriks produk vs pendapatan, margin per konten, rekomendasi realokasi, export laporan.
**CSV/otomasi tidak masuk MVP** — menambah kerumitan tanpa nilai pada volume data ini.
**Fase 2:** perbandingan periode lanjutan, notifikasi WhatsApp/Telegram, papan aliran pendapatan.
**Fase 3:** AI untuk draft hook & caption dari winning library, prediksi performa, ekstraksi tabel dari screenshot yang lebih andal.
**Tidak akan dibangun (keputusan sadar):** integrasi API marketplace & bot login otomatis.

**Yang sengaja TIDAK dilakukan di MVP:** scraping otomatis penuh (risiko ToS), fitur sosmed lengkap (komentar/DM),
akuntansi. Fokus dulu pada keputusan konten → penjualan.

---

## 8. Risiko & mitigasi

| Risiko | Mitigasi |
|---|---|
| **Tidak ada akses data selain TikTok Affiliate; input manual via PC** | Input-first: tempel clipboard + form cepat; indikator kelengkapan; volume konten diturunkan agar bisa dicatat jujur |
| Input manual terlewat beberapa hari | Indikator kelengkapan menandai hari kosong; skor memakai median periode yang ada, bukan asumsi |
| Tim tetap kembali ke spreadsheet | Planner dibuat lebih cepat dari sheet (1 klik, mobile-friendly) + laporan otomatis yang tidak ada di sheet |
| Salah menyimpulkan (atribusi terlalu percaya diri) | Tampilkan asumsi atribusi di UI; labeli "indikatif", bukan "pasti" |
| Konsentrasi 1 SKU (kasus 82%) | Alert konsentrasi otomatis + rencana diversifikasi 3 SKU/bulan |
| Akun kena limit karena duplikasi | Deteksi duplikat & aturan 1 angle = 1 akun |

---

## 9. Definisi sukses (setelah 60 hari)

1. **100% konten** tercatat sebagai baris data, bukan sel gabungan.
2. **Laporan mingguan keluar tanpa kerja manual** (<5 menit).
3. **Tayangan dari SKU teratas turun ke <50%** total (diversifikasi nyata), **dan** porsi SKU bertayangan-tinggi-tapi-GMV-nol
   turun di bawah 20% tayangan.
4. **GMV per 1.000 tayangan naik ≥50%** dari baseline Rp 71.819 (target: ≥ Rp 108 rb), tanpa menambah jumlah konten.
5. **Comment rate naik ≥3×** dari baseline 0,39%.
5. Setiap keputusan "perbanyak/hentikan" punya **jejak angka**, bukan perasaan.
