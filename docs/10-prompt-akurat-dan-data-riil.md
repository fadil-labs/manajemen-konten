# 10 — Prompt akurat, referensi visual, dan data riil TikTok

Tiga permintaan yang dijawab dokumen ini:

1. Prompt harus menghasilkan visual yang **mirip produk aslinya**, dengan tombol unggah gambar produk & model.
2. Studio Video punya bagian khusus untuk **membuat prompt lengkap** yang bisa dipakai di banyak generator.
3. Klik link di Katalog membuka **halaman produk**.

Plus satu hal yang mengubah banyak angka: **data riil TikTok Affiliate**.

---

## 1. Visual akurat: kunci ke foto, bukan ke kata sifat

Masalah mendasar prompt lama: `"kasur biru tebal 10 cm"`. Generator video tidak
punya cara tahu kasur mana yang dimaksud, jadi ia **mengarang bentuk**. Video
jadi terlihat bagus tapi salah produk — dan pembeli yang menunggu barang lain
membuat pesanan batal.

Perbaikannya dua lapis:

**Lapis 1 — referensi gambar.** Panel *Referensi visual produk* di Studio Video
menyediakan 5 slot:

| Slot | Peran | Wajib |
|---|---|---|
| Produk tampak depan | mengunci bentuk, warna, proporsi | ya |
| Produk samping / 3-4 | mengunci ketebalan & siluet | tidak |
| Detail bahan/label | mengunci tekstur & label | tidak |
| Wajah model | menjaga wajah sama antar video | tidak |
| Ruangan | suasana rumah Indonesia | tidak |

Gambar dikompres di browser ke 1600 px / ≤2 MB lalu disimpan di
`localStorage` (bukan database — ini gambar besar dan hanya dipakai saat
membuat video). Semuanya berjalan di perangkat; tidak ada yang diunggah ke
server.

**Lapis 2 — blok "preserve".** Prompt tidak lagi mendeskripsikan ulang produk.
Prompt menyebut: *"produk dari gambar referensi 1, jangan ubah bentuk, warna,
dan label"*, lalu hanya menjelaskan **gerakan**. Ini persis rekomendasi Kling
untuk image-to-video: mendeskripsikan ulang gambar justru membuat hasilnya
melenceng.

Batas yang jujur: referensi membuat produk *mirip*, bukan identik piksel.
Label kecil dan logo tetap harus diperiksa di hasil akhir.

---

## 2. Pembuat prompt di Studio Video

Ada tab baru **"Buat prompt baru"** dan panel *Pembuat prompt video* di atas
daftar naskah. Alurnya:

1. Pilih **produk** (19 produk yang sudah punya riwayat pesanan) dan **pilar konten**.
2. Pilih **generator tujuan** — format prompt menyesuaikan model itu.
3. Centang **"Kunci ke foto referensi"** (default aktif kalau foto sudah diunggah).
4. Salin. Ada tiga tombol: prompt saja, prompt + negative + display text, atau negative saja.

### Format per generator

| Generator | Struktur yang dipakai | Catatan penting |
|---|---|---|
| **Veo 3.1** | Kamera → Subjek → Aksi → Konteks → Gaya → baris audio | Menerima 3 gambar referensi; sebut peran tiap gambar di prompt |
| **Kling 3.0** | Gerakan + kamera + "keep still" | Image-to-video paling akurat untuk produk; jangan deskripsikan ulang foto |
| **Sora-style** | Narasi + blok Camera / Action / Setting / Sound | Aplikasi Sora tutup Sep 2026, formatnya tetap dipakai |
| **Runway Gen-4** | Sama seperti Kling | Paling toleran; satu gerakan kamera saja |
| **Seedance 2.0** | Struktur universal 7 bagian | Bisa multi-shot, tapi 1 shot/klip lebih aman |
| **Universal** | Shot, Subjek, Aksi, Latar, Cahaya, Gaya, Audio | Kalau ragu, pakai ini |

### Aturan yang tertanam di setiap prompt

- **Satu shot, satu aksi, satu gerakan kamera.** Beberapa aksi dalam 8 detik
  membuat model mencampurnya jadi gerakan aneh.
- **Audio dipisah.** Veo akan mengarang musik kalau tidak ditulis "no music".
- **Tidak ada teks di dalam video.** Semua model masih gagal menulis huruf.
  Display text ditambahkan di CapCut/TikTok.
- **Blok "keep still".** Menyebut apa yang harus *diam* lebih efektif daripada
  daftar larangan panjang.
- **Negative singkat**: tanpa jari berlebih, tanpa logo karangan, tanpa
  perubahan bentuk produk.

### Pilar konten, dipilih dari data

| Pilar | Kenapa dipakai |
|---|---|
| Demo pakai (orang + barang nyata) | Video penyumbang 70% komisi akun ini berisi orang yang benar-benar memakai barangnya |
| Before/after ruangan | "Mengubah ruangan" menghasilkan GMV Rp 2,7 jt dari **78 tayangan** |
| Jawab keberatan | Komentar pembeli berulang: "cod bisa neng", "itu kasur ukr n b" |
| Harga & nilai | Tiket Rp 200–600 rb paling sering lunas |
| Unboxing | Menurunkan keraguan "barang tidak sesuai foto" |

---

## 3. Link produk di Katalog

Kolom **Link produk** di setiap baris Katalog:

- **"buka produk ↗"** — membuka halaman produk di TikTok. Kalau baris itu
  berhasil dicocokkan ke produk riil, link memakai nama produk + toko aslinya;
  kalau tidak, memakai pencarian nama + brand (tidak pernah 404).
- **"toko"** — membuka pencarian toko aslinya.
- **Kolom isian** — tempat menempel **link afiliasi Anda** (`https://vt.tiktok.com/...`).
  Begitu diisi, tombol berubah jadi "link afiliasi ↗" dan memakai link itu.
  Tersimpan di browser, jadi tetap ada setelah refresh.

Kenapa tidak langsung memakai ID produk TikTok? ID di ekspor adalah ID produk,
bukan ID item yang dipakai di URL tampilan. Membuat URL dari ID itu menghasilkan
tautan mati. Jadi aplikasi memakai rute yang selalu hidup, dan link afiliasi
asli Anda menang kalau ada.

---

## 4. Data riil: 148 pesanan yang mengubah angka

Sumber: `affiliate_orders_7718632289907689217.xlsx` (kopi di `data-riil/`,
tidak ikut repo) + 21 screenshot dashboard.

### Angka yang perlu dilihat sekali, lalu diingat

| | Nilai |
|---|---|
| GMV 148 pesanan | Rp 100.756.240 |
| Komisi benar-benar cair | **Rp 826.458** |
| Rate efektif | **0,82%** |
| Rate bila semua lunas | 3,44% |
| Tarif rata-rata di katalog | 8,43% |
| Pesanan batal | **57 (39%)** |
| AOV | Rp 680.785 |

Tarif 8,43% di katalog tidak pernah menjadi uang 8,43%. Yang masuk 0,82%.
Bahkan bila semua pesanan lunas pun hanya 3,44%. Sebabnya dua: hampir 4 dari
10 pesanan tidak dibayar, dan sebagian produk yang paling banyak dilihat
justru bertarif 1–3%.

### Siapa yang benar-benar membayar

| Produk | GMV | Komisi cair |
|---|---|---|
| Kasur Busa 3 Orang (Azzam Foam) | Rp 32,1 jt | **Rp 678.495** (potensi Rp 1,53 jt) |
| Xiaomi TV A 43" | Rp 17,0 jt | Rp 29.231 |
| HETCH V10 Vacuum | Rp 1,34 jt | Rp 33.565 |
| HAN RIVER Humidifier | Rp 742 rb | Rp 38.367 |
| Kasur Single 180×90 | Rp 244 rb | Rp 7.257 |
| **Samsung 32" TV** | **Rp 18,1 jt** | **Rp 0** |
| Xiaomi TV A Pro 55 | Rp 5,2 jt | Rp 0 |

Satu produk = 82% komisi. Sembilan produk dengan GMV ≥ Rp 1 jt tidak
menghasilkan apa pun.

### Satu video menghasilkan 70% komisi

Konten `7676285376478121234` (kasur 3 orang, Azzam Foam): 82 dari 96 pesanan
produk itu, **Rp 580.111 komisi = 70% dari total Rp 826.458**, masih berjalan
sejak 16 Sep 2026. Rata-rata video lain di bawah Rp 20 rb. Pola yang bekerja:
orang nyata, barang nyata, menjawab ukuran.

### Efisiensi, bukan jumlah video

- 6–12 Des: **151 video**, 68,2K tayangan, 23 unit → **6,6 video per penjualan**.
- Video "TV 32 inch Samsung": **27 tayangan** → GMV Rp 2,3 jt.
- Video "mengubah ruangan": **78 tayangan** → GMV Rp 2,7 jt.
- Video "Kasur 26 Agustus": 3.800 tayangan → 5 unit.

Kesimpulan yang dipakai di aplikasi: berhenti mengejar jumlah video. Ulangi
pola yang sudah terbukti, dan pakai rate efektif untuk memilih produk.

### Yang berubah di aplikasi

- Menu baru **Data Riil** (`/#riil`) — semua angka di atas, plus tabel 19 produk
  dengan kolom link.
- `app/src/data/tiktokRiil.ts` — sumber angka, dipakai halaman itu dan
  Pembuat Prompt (pilihan produk = produk yang benar-benar pernah terjual).
- `app/src/data/promptVideo.ts` — format prompt per generator + slot referensi.
- `app/src/components/UnggahReferensi.tsx`, `PembuatPrompt.tsx`.
- `app/src/pages/DataRiil.tsx`.
- `app/src/pages/Katalog.tsx` — kolom Link produk.
- `app/src/pages/StudioVideo.tsx` — panel referensi + pembuat prompt.

### Batas kejujuran

- Ekspor 148 pesanan, 16 Sep – 12 Des 2026. Status "Dalam proses" dan
  "AwaitingPayment" masih bisa berubah.
- Tayangan per video hanya terbaca untuk 14 video dari screenshot; sisanya
  tidak dipetakan. Video bertayangan <200 menghasilkan "GMV per 1.000
  tayangan" puluhan juta rupiah — itu satu pembeli, bukan efisiensi. Halaman
  Data Riil memakai per-100 tayangan dan memberi peringatan.
- Kolom **"Perkiraan acuan komisi"** di ekspor berisi **harga produk**, bukan
  komisi. Menganggapnya komisi membuat rate menjadi 93–100% dan total potensi
  meleset jadi Rp 98 jt. Potensi di aplikasi dihitung dari "Perkiraan komisi
  standar + Iklan Toko" = Rp 3.463.750.
- Angka ini menggantikan benchmark kategori **untuk keputusan**, bukan
  mengubah riwayat pesanan.
