# manajemen-konten

Review data + blueprint aplikasi **KontenOps** untuk operasi konten multi-akun
(12 akun · 18 brand · 29 SKU · 1.068 konten · GMV teratribusi terukur).

## Isi repo

| File | Isi |
|---|---|
| `docs/01-review-data.md` | **Hasil review utama** — temuan dari spreadsheet `KONTEN PLANNER 2026 Nofiati Ayu` + 4 tangkapan layar statistik & GMV, diagnosis, quick wins, kerangka ukur |
| `docs/02-blueprint-aplikasi.md` | Blueprint aplikasi: 7 modul, alur kerja harian, arsitektur, roadmap 6 minggu, MVP vs fase lanjut, risiko |
| `docs/03-skema-database.sql` | Skema PostgreSQL/Supabase: master data, konten, metrik per umur, **GMV teratribusi**, rekomendasi + 4 view analitik |
| `docs/04-analisis-pendapatan.md` | **Analisis GMV** — 6 unit / Rp 10,77 jt, keterpisahan tayangan vs pendapatan, 3 kelas produk, uji 7 hari |
| `docs/05-analisis-reward-komisi.md` | **Analisis reward/komisi** — Rp 1,57 jt/30 hari, koreksi ekstrapolasi 14,4×, 100% satu sumber, margin per konten |
| `docs/06-strategi-data-input.md` | **Batasan data & strategi input** — hanya TikTok Affiliate via PC; rancangan input-first (tempel clipboard, form, OCR), ritual 2,5 menit/hari |
| `mockup/index.html` | Pratinjau UI konsep 9 layar (dashboard, statistik, riset, planner, konten, produk, penjualan, laporan, pengaturan) |

## Menjalankan pratinjau

```bash
python3 -m http.server 8080 --directory mockup
# buka http://localhost:8080
```

## Ringkasan temuan

**Realitas pendapatan (bukan ekstrapolasi):** komisi/reward **Rp 1.567.180 per 30 hari** (± Rp 52 rb/hari),
**100% dari satu program** (TikTok Shop untuk Kreator), dengan **9 aliran lain Rp 0**.
Pada 12 Des tercatat 6 unit / Rp 10,77 jt — tetapi itu **hari terbaik ±14× rata-rata**; GMV implied 30 hari ≈ **Rp 22,4 jt**.
**Reward per konten hanya Rp 18.223/bulan** — konten masih berfungsi sebagai biaya, bukan aset.

**Masalah utamanya: konten diarahkan ke produk yang salah.**

| Fakta | Angka |
|---|---|
| SKU dengan **82% tayangan** (Samsung WABOH42) | **Rp 0 GMV** hari itu |
| 3 unit TV | **73% GMV** (Rp 9,6 jt) dengan porsi tayangan kecil |
| SOSEKI Soy Milk Maker | 362 suka (juara #2 suka) → hanya **6% GMV** |
| Sampel komentar | 2.568 suka : **10 komentar** (1 : 257) |
| Rencana vs realisasi | konsep 30 VT/hari → realisasi 0–12/hari; kalender kosong Apr–Jun |
| Reward 30 hari | **Rp 1.567.180** · **100% dari TikTok Shop untuk Kreator** · 9 aliran lain Rp 0 |
| Reward per konten | **Rp 18.223/bulan** · Rp 2.685 per konten lifetime (1.068 konten) |

Metrik kompas baru: **GMV per 1.000 tayangan ≈ Rp 71.819** (baseline), ~25.000 tayangan per unit terjual.

## Batasan data (penting)

Data **hanya** dari **TikTok Affiliate**, diakses lewat **PC** — tidak ada export, API, atau akses Seller.
Karena itu aplikasi dirancang **input-first**: tempel tabel dari clipboard (± 15 baris/hari, 2,5 menit),
bukan impor otomatis. Lihat `docs/06-strategi-data-input.md`.

## Keputusan yang menunggu Anda

1. **Buka aliran pendapatan kedua** (LIVE atau Seller) — 100% pendapatan dari satu program adalah risiko terbesar.
   *(Catatan: Seller perlu akses data yang saat ini Anda belum punya — ini rencana bisnis, bukan fitur aplikasi.)*
2. Setujui **realokasi produk**: kurangi slot mesin cuci, naikkan TV (tanpa menambah total konten).
3. Target formal pindah ke **reward & margin per konten**, bukan tayangan atau jumlah upload.
4. Mulai **catat harian** dari PC (bisa mulai di spreadsheet 8 kolom hari ini, tanpa menunggu aplikasi).

## Langkah teknis berikut

1. Review `docs/01-review-data.md` lalu `docs/04-analisis-pendapatan.md`.
2. Setujui blueprint & roadmap (`docs/02-blueprint-aplikasi.md`).
3. Putuskan: aplikasi Next.js penuh (6 minggu) atau jembatan impor CSV + dashboard (3–5 hari).
4. Bila disetujui: buat project Supabase baru lalu jalankan `docs/03-skema-database.sql`.
   *(Catatan: 3 project Supabase yang ada berstatus INACTIVE dan milik pekerjaan lain — tidak disentuh.)*
