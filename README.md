# manajemen-konten

Sistem manajemen konten TikTok Affiliate untuk **@nofiati.ayu** — kampanye 12.12.

## Isi

| File | Fungsi |
|------|--------|
| `index.html` + `app.js` + `styles.css` | **Aplikasi web** — Studio generate (salin caption & prompt 1 klik), Jadwal posting, Tracker komisi/views, Produk, Panduan |
| `data/content-1212.json` | 30 konten siap pakai: caption unik + prompt Google Flow 10 & 15 detik |
| `CAPTION-1212.md` | Versi markdown dari 30 konten (baca cepat / cadangan) |
| `AUDIT-7-HARI.md` | Hasil audit akun, aturan pilih produk, rencana transisi hybrid |

## Menjalankan

```bash
python3 -m http.server 8080 --bind 0.0.0.0
```

Buka `http://localhost:8080` — data status & tracker tersimpan di browser (localStorage) + bisa export CSV/JSON.

## Alur kerja harian

1. **Studio** → salin caption + prompt → paste ke Google Flow
2. Video jadi → edit cepat (TTS/musik trending + overlay foto produk asli) → posting sesuai jadwal
3. Ubah status → isi views & komisi di **Tracker** setelah 24 jam
