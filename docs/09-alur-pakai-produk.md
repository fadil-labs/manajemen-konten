# 09 — Alur pakai: dari peluang riset sampai konten tayang

Dokumen ini menjawab satu pertanyaan: **setelah riset dikirim, produk itu dipakai bagaimana?**
Jawabannya ada di aplikasi, bukan di dokumen ini — buka **Riset Produk → tab "Alur kerja"**
(sekarang tab default). Dokumen ini hanya peta dan alasan di balik aturannya.

## Peta 5 tahap (tidak bisa dilompati)

| Tahap | Bukti yang wajib ada | Tanpa bukti |
|---|---|---|
| `peluang` | catatan riset (harga benchmark, komisi acuan) | tidak bisa masuk katalog |
| `dicek` | **link produk + harga layar + komisi layar** | tidak ada yang bisa diklik pembeli |
| `dikatalogkan` | baris di Katalog & Tarif | tidak ikut hitungan komisi |
| `siap` | minimal 1 prompt di Studio Video | tidak masuk jadwal wajib upload |
| `tayang` | konten di arsip dengan `produk_id` + tanggal tayang | slot tidak tertutup |

Aturannya sengaja kaku di satu titik: **link + dua angka layar**. Itu satu-satunya
hal yang membedakan "produk bagus menurut riset" dari "produk yang benar-benar bisa
menghasilkan komisi". Angka riset dipakai untuk memilih; angka layar dipakai untuk memutuskan.

## 6 perintah harian

1. **Salin link** — buka peluang, tempel link affiliate dari aplikasi (TikTok Shop / Shopee).
2. **Verifikasi 3 menit** — isi harga layar, komisi layar, jumlah pesaing. Tahap naik ke `dicek`.
3. **Tambahkan ke katalog** — tombol langsung ke Katalog & Tarif; tarif masuk statistik.
4. **Ambil prompt** — tombol "Prompt" membuka Studio Video dengan produk itu terpilih.
5. **Ambil slot** — Jadwal Upload menunjukkan produk mana yang wajib diunggah per jam.
6. **Tandai tayang** — hanya setelah konten ada di arsip; tahap jadi `tayang`, slot tertutup.

## Kenapa jadwal bisa "tahu" produk mana yang wajib

`susunTugas()` di `app/src/lib/wajibUpload.ts` hanya memilih produk yang lolos dua syarat:
punya SKU di kandidat **dan** punya prompt. Produk tier `inti` didahulukan, lalu `pendukung`.
Satu produk maksimal satu kali per hari, dan produk yang sudah `tayang` tidak dijadwalkan ulang.
Setiap kartu slot membawa satu tombol **"Buka prompt di Studio"** yang membuka Studio dengan
produk slot itu terpilih — jadi tidak ada lagi tebak-tebakan "hari ini bikin konten apa".

## Tautan langsung (bisa di-bookmark)

Alamat Studio menerima produk di hash, jadi satu produk bisa dibuka langsung
tanpa klik berlapis:

| Tujuan | Alamat |
|---|---|
| Alur kerja | `/#riset` |
| Katalog tarif | `/#katalog` |
| Jadwal upload | `/#jadwal` |
| Prompt satu produk | `/#studio/SOFA-DOOMIS-3S` (atau `/#studio/k18`) |

Tombol produk di Jadwal dan di daftar langkah memakai bentuk ini, sehingga
refresh tidak pernah membuang pilihan produk.

## Angka hari ini (12 Des 2026)

- 18 peluang, 9 layak, 13 produk siap dijadwalkan.
- 4 slot/hari: 11.00 · 13.00 · 19.30 · 21.00 (toleransi ±70 menit).
- Contoh beban 12 Des: sofa DOOMIS, lemari Pandora, kasur Inoac, rak piring —
  potensi komisi Rp1.015.782 bila masing-masing menghasilkan satu penjualan.
- Produk inti yang belum tayang: r03 sofa, r01 lemari besi, r02 kasur.

## Yang ditambahkan pada versi ini

- Tab **Alur kerja** jadi default di Riset Produk, dengan progres 5 tahap per produk
  dan daftar langkah yang tombolnya hanya aktif kalau buktinya sudah ada.
- Form verifikasi menulis ke tabel `produk_alur` (Supabase, butuh PIN).
- Jadwal Upload: produk target per slot + tombol langsung ke Studio + panel
  "Daftar wajib upload hari ini".
- Tiap langkah panduan punya tombol pintas ke tab/menu yang dimaksud.
- `kejanggalan` per produk: link belum ada, siap tanpa prompt, persentase tak cocok.
