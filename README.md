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
| `mockup/index.html` | Pratinjau UI konsep 9 layar (dashboard, statistik, riset, planner, konten, produk, penjualan, laporan, pengaturan) |

## Menjalankan pratinjau

```bash
python3 -m http.server 8080 --directory mockup
# buka http://localhost:8080
```

## Ringkasan temuan

**Kabar baik:** Anda **sudah menghasilkan uang** — 6 unit, **Rp 10.772.800** dalam satu hari,
AOV **Rp 1,8 juta**. Dengan tiket sebesar ini Anda tidak butuh viral; butuh 10–20 order tepat sasaran/bulan.

**Masalah utamanya: konten diarahkan ke produk yang salah.**

| Fakta | Angka |
|---|---|
| SKU dengan **82% tayangan** (Samsung WABOH42) | **Rp 0 GMV** hari itu |
| 3 unit TV | **73% GMV** (Rp 9,6 jt) dengan porsi tayangan kecil |
| SOSEKI Soy Milk Maker | 362 suka (juara #2 suka) → hanya **6% GMV** |
| Sampel komentar | 2.568 suka : **10 komentar** (1 : 257) |
| Rencana vs realisasi | konsep 30 VT/hari → realisasi 0–12/hari; kalender kosong Apr–Jun |

Metrik kompas baru: **GMV per 1.000 tayangan ≈ Rp 71.819** (baseline), ~25.000 tayangan per unit terjual.

## Keputusan yang menunggu Anda

1. Setujui **realokasi produk**: kurangi slot mesin cuci, naikkan TV (tanpa menambah total konten).
2. Target formal pindah ke **GMV per 1.000 tayangan**, bukan jumlah upload.
3. Kirim **export GMV teratribusi harian per produk 30–90 hari** (paling mendesak — sampel sekarang 1 hari).

## Langkah teknis berikut

1. Review `docs/01-review-data.md` lalu `docs/04-analisis-pendapatan.md`.
2. Setujui blueprint & roadmap (`docs/02-blueprint-aplikasi.md`).
3. Putuskan: aplikasi Next.js penuh (6 minggu) atau jembatan impor CSV + dashboard (3–5 hari).
4. Bila disetujui: buat project Supabase baru lalu jalankan `docs/03-skema-database.sql`.
   *(Catatan: 3 project Supabase yang ada berstatus INACTIVE dan milik pekerjaan lain — tidak disentuh.)*
