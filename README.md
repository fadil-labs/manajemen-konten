# manajemen-konten

Aplikasi **KontenOps** + kumpulan riset untuk operasi konten TikTok Affiliate
(12 akun · 18 brand · 29 SKU · 1.068 konten · reward terukur Rp 1,57 jt/30 hari).

## Buka aplikasinya

**Online:** https://manajemen-konten-two.vercel.app

**Lokal:**

```bash
cd app
npm install
npm run dev     # http://localhost:5173
```

Data tersimpan di **Supabase** (project `kontenops`). Halaman bisa dibaca siapa pun,
tapi menyimpan butuh PIN — **PIN awal `1234`**, segera ganti di halaman Input Data.
Detail: `supabase/README.md`.

**8 halaman:**

| Halaman | Isi |
|---|---|
| **Ringkasan** | Kontradiksi tayangan vs pendapatan, kurva reward baseline vs event, peluang teratas, keputusan yang menunggu |
| **Pendapatan** | Reward 7/30/60 hari, peta 10 aliran (1 aktif), GMV per produk, jalur ke Rp 10 jt/bln, koreksi angka |
| **Riset Produk** | 17 kandidat dengan filter komisi/harga/pesaing, skor peluang 0–100, margin per order, metode & verifikasi |
| **Katalog & Tarif** | 20 tarif komisi **riil** dari screenshot "Produk show" (median 7,29%), dibandingkan dengan benchmark kategori lama, temuan riset |
| **Studio Video** | **21 prompt siap pakai untuk 17 produk** (10s & 15s): durasi, visual hook, petunjuk visual, display text, VO + prompt AI bahasa Inggris |
| **Jadwal Upload** | 4 slot/hari (11.00 · 13.00 · 19.30 · 21.00), toleransi ±70 menit; slot **tertutup otomatis** begitu konten produk itu masuk arsip, bukan karena dicentang |
| **Input Data** | Parser tempel clipboard, form manual, reward harian, **OCR screenshot** (tabel tarif) → tab koreksi → tersimpan permanen ke Supabase |
| **Arsip Konten** | 1.068 konten, pelajaran dari arsip, produk dengan bukti pendapatan |

Teknis: React 18 + TypeScript + Tailwind v4 + Vite + Supabase. `npm run build` bersih
(±183 kB app + 141 kB React + 232 kB Supabase; modul OCR 15 kB dimuat hanya saat dipakai,
mesin Tesseract 2,8 MB diunduh sekali lalu di-cache browser). Tanpa koneksi database,
aplikasi otomatis memakai data lampiran — tidak pernah kosong.

## Dokumen riset

| File | Isi |
|---|---|
| `docs/01-review-data.md` | Review data planner + statistik: temuan, diagnosis, quick wins |
| `docs/02-blueprint-aplikasi.md` | Blueprint modul, roadmap, arsitektur, MVP |
| `docs/03-skema-database.sql` | Skema Postgres/Supabase siap jalan + 8 view analitik |
| `docs/04-analisis-pendapatan.md` | Analisis GMV: 6 unit / Rp 10,77 jt, realokasi produk |
| `docs/05-analisis-reward-komisi.md` | Reward Rp 1,57 jt/30 hari, koreksi 14,4×, margin per konten |
| `docs/06-strategi-data-input.md` | Batasan data & strategi input-first |
| `docs/07-otomasi-data.md` | **Jawaban: bisakah data diambil otomatis?** (tidak — dan kenapa) |
| `mockup/index.html` | Mockup statis awal (arsip) |
| `supabase/schema.sql` | Skema yang terpasang: 7 tabel, RLS baca/tulis, 2 view, fungsi ganti PIN |
| `supabase/README.md` | Catatan Supabase + Vercel: kredensial, keamanan, cara deploy |

## Tiga temuan utama

1. **82% tayangan → Rp 0.** Samsung WABOH42 juara tayangan, nol pendapatan; 3 unit TV = 73% GMV.
2. **Reward Rp 18.223 per konten/bulan.** 1.068 konten seumur hidup = Rp 2,87 jt. Konten masih biaya, bukan aset.
3. **100% pendapatan dari 1 program.** 9 dari 10 aliran platform = Rp 0.

## Batasan yang sudah disepakati

Data **hanya** dari TikTok Affiliate, diakses **via PC**, tanpa export/API. Karena itu aplikasi dirancang
**input-first**: tempel tabel dari clipboard (± 15 baris/hari, 2,5 menit) — bukan impor otomatis.
Lihat `docs/07-otomasi-data.md` untuk alasan lengkapnya.

## Catatan kejujuran data

- Angka reward & GMV = **persis dari tangkapan layar** Anda.
- Angka komisi kandidat = **benchmark kategori** (Elektronik 3–8%, Home & Living 8–15%), **bukan** tarif resmi
  per produk — wajib dicek di app sebelum produksi.
- Kolom "pesaing" dan "iklan" = penilaian kualitatif, bukan angka terukur (TikTok tidak menyediakannya).
- Ekstrapolasi awal "Rp 323 jt/bulan" sudah **dikoreksi** menjadi Rp 1,57 jt/bulan (reward nyata).
