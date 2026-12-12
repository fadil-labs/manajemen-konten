# manajemen-konten

Review data + blueprint aplikasi **KontenOps** untuk operasi konten multi-akun
(12 akun · 18 brand · 29 SKU · 1.068 konten).

## Isi repo

| File | Isi |
|---|---|
| `docs/01-review-data.md` | **Hasil review utama** — temuan dari spreadsheet `KONTEN PLANNER 2026 Nofiati Ayu` + 3 screenshot statistik, diagnosis, quick wins, kerangka ukur |
| `docs/02-blueprint-aplikasi.md` | Blueprint aplikasi: 7 modul, alur kerja harian, arsitektur, roadmap 6 minggu, MVP vs fase lanjut, risiko |
| `docs/03-skema-database.sql` | Skema PostgreSQL/Supabase siap jalan: master data, konten, metrik per umur, pesanan, atribusi, rekomendasi + 3 view analitik |
| `mockup/index.html` | Pratinjau UI konsep (dashboard, statistik, riset, planner, konten, produk, penjualan, laporan, pengaturan) |

## Menjalankan pratinjau

```bash
python3 -m http.server 8080 --directory mockup
# buka http://localhost:8080
```

## Ringkasan temuan (3 poin)

1. **Volume besar, sinyal nol** — 1.068 konten, 2.568 suka : 10 komentar di sampel (1 komentar per 257 suka).
2. **Ketergantungan 1 SKU** — 8 dari 10 konten teratas 28 hari = Samsung WABOH42 → 82% tayangan.
3. **Rencana tanpa hasil** — konsep 30 VT/hari, realisasi 0–12; planner tidak punya satu pun kolom metrik.

## Langkah berikut

1. Review `docs/01-review-data.md` (khususnya bagian 6: data yang perlu disiapkan).
2. Setujui blueprint & roadmap (`docs/02-blueprint-aplikasi.md`).
3. Siapkan 3 export: daftar konten+metrik, pesanan, produk → aplikasi bisa langsung diisi.
