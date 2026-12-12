# Riset Produk Affiliate — Satu Niche: Home & Living

> **Pertanyaan yang dijawab dokumen ini:** produk apa saja yang layak dibuat konten affiliate,
> masih di dalam niche yang sudah dimiliki (perabot / elektronik rumah tangga / home living),
> dan bisa menghasilkan penjualan?
>
> **Status:** riset 12 Des 2026 · 18 peluang · 16 prompt untuk 12 produk siap rekam · rencana 4 pekan.
> Semua tampil di aplikasi: menu **Riset Produk** → tab *Peluang baru*, *Kandidat lama*, *Rencana 4 pekan*, *Sumber & metode*.

---

## 0. Ringkasan untuk yang tidak punya waktu membaca 20 menit

| Pertanyaan | Jawaban singkat | Bukti |
|---|---|---|
| Niche tetap sama? | Ya. 18 dari 18 peluang ada di home living / perabot / rumah tangga. Tidak ada kecantikan, makanan, atau fashion meski kategori itu paling laku. | `app/src/data/risetPasar.ts` |
| Produk terbaik? | **Sofa DOOMIS (skor 80, Rp221.740/penjualan)**, **lemari besi Pandora (70, Rp123.000)**, **kasur — 6 varian (69, rata Rp111.347)** — ketiganya sudah punya tarif riil di akun Anda. | tab Peluang baru |
| Yang paling mengejutkan? | Sofa DOOMIS punya tarif **15,50%** (tertinggi dari 20 produk) tapi **nol konten**. | tarif riil akun |
| Yang harus dibuang? | Meja makan rotan (Rp17.000/penjualan < biaya produksi Rp45.000), penjepit seprai & rak dapur adjustable (Rp2.000–18.000/unit). | tab Rencana → "Sengaja tidak diprioritaskan" |
| Target realistis? | **Rp 1 jt/bulan komisi bersih** butuh ~5–8 penjualan/bulan dari 3 produk inti — bukan 30 konten/hari. | panel Kapasitas nyata |
| Yang belum bisa dipastikan? | GMV per produk di pasar ID. Tidak ada sumber publik yang bisa diverifikasi → skor tidak memakai GMV. | tab Sumber & metode |

---

## 1. Metode: kenapa skornya begini

Riset ini **tidak** memakai "produk viral" sebagai dasar. Viral ≠ komisi. Yang dipakai empat angka yang bisa dicek ulang:

| Komponen | Bobot | Sumber | Kenapa |
|---|---|---|---|
| Komisi nominal per penjualan (Rp) | 40% | tarif riil akun + benchmark pasar | Yang membayar Anda adalah rupiah, bukan persen |
| Kecocokan niche | 25% | kategori yang sudah punya konten/aset di akun | Audiens sudah ada → biaya per penjualan turun |
| Kekuatan bukti permintaan | 20% | status data: tarif riil / benchmark / perlu dicek | Membedakan "sudah terbukti" vs "kelihatan bagus di internet" |
| Kemudahan produksi konten | 15% | harga & ukuran produk | Produk kecil bisa direkam di kamar yang sama |

**Penalti ekonomi (penting):** kalau komisi per penjualan < Rp 25.000 → skor × 0,6; < Rp 45.000 → skor × 0,85.
Ini yang menahan produk viral murah (rak susun, lampu sensor) turun ke tier *pelengkap* walaupun muncul terus di FYP.

**Yang sengaja tidak dipakai:**
- **GMV per produk** — tidak ada data publik yang bisa diverifikasi untuk pasar Indonesia. Angka FastMoss/Kalodata yang beredar tidak bisa saya buka satu per satu dan tidak mencakup semua produk.
- **Jumlah kreator pesaing** — TikTok tidak mempublikasikannya; penilaian "pesaing" di daftar kandidat lama bersifat indikatif.
- **Skor AI/rating toko** — tidak tersedia dalam bentuk yang bisa diaudit.

### Tiga tier

| Tier | Ambang skor | Arti | Perlakuan |
|---|---|---|---|
| **inti** | ≥ 65 | komisi nominal besar + audiens sudah ada | konten utama, dapat slot tiap pekan |
| **pendukung** | 48–64 | menjanjikan tapi butuh 2–3 konten untuk dibuktikan | uji, hentikan kalau <10 klik dalam 14 hari |
| **pelengkap** | < 48 | komisi kecil / bukti lemah | hanya isi keranjang video lain |

---

## 2. Temuan riset (angka + konsekuensi)

### 2.1 Batas komisi dinamis Rp60.000 mengubah matematika tiket besar
Sejak **16 Sep 2026** komisi dinamis platform dibatasi **Rp60.000/item**, tarif **3–8%** per kategori
(furnitur 6,5%; perlengkapan rumah tangga 8%; peralatan rumah tangga 6%).
**Konsekuensi:** seller furnitur punya ruang lebih sempit untuk memberi komisi affiliate di tiket besar —
itu sebabnya tarif Anda di produk >Rp1 jt sering 5–7%. **Balik logikanya:** kejar produk **Rp300rb–900rb
dengan tarif 10%+**, bukan TV Rp5,2 jt dengan 5,5%.

### 2.2 Persentase kecil bisa lebih besar dari persentase besar
| Produk | Harga | Tarif | Komisi/penjualan |
|---|---|---|---|
| Meja makan rotan | Rp 790.500 | 2,15% | **Rp 17.000** |
| Mesin cuci mini | Rp 308.650 | 15,37% | **Rp 47.450** |
| Lemari Pandora | Rp 1.999.500 | 6,15% | **Rp 123.000** |
| Sofa DOOMIS | Rp 1.430.630 | 15,50% | **Rp 221.740** |

Dengan estimasi biaya produksi satu konten **Rp 45.000**, dua baris pertama tidak bisa jadi konten utama.

### 2.3 Organizer = pintu masuk audiens, bukan mesin uang
Kategori organizer tumbuh **8–12%/tahun** (gantung) dan **12–15%/tahun** (laci tarik bawah wastafel),
tapi komisinya **Rp2.000–18.000/unit**. Pakai untuk menarik orang masuk, lalu arahkan ke produk inti di video yang sama.

### 2.4 Aset terbaik belum dipakai
**9 dari 18** peluang memakai tarif riil, dan 4 di antaranya bertarif tinggi tapi belum dipakai:
sofa DOOMIS 15,50% (Rp221.740), mesin cuci mini 15,37% (Rp47.450), kasur Inoac 180×200 14,07% (Rp251.500),
kasur Mosswood C1 11,44% (Rp127.920). Ini pekerjaan termurah yang tersedia.

### 2.5 Kamar & kasur adalah kekuatan yang bisa diperlebar
Kategori kamar tidur tumbuh **CAGR 4,95%** (paling cepat dari semua segmen furnitur) karena kamar jadi ruang kerja.
Satu video kamar bisa memuat **4 keranjang**: kasur + lemari + rak susun + penjepit seprai.

### 2.6 Tiga produk yang harus berhenti jadi konten utama
| Produk | Alasan |
|---|---|
| Meja makan rotan | Rp 17.000/penjualan — di bawah biaya produksi |
| Dehumidifier 2,74% | nominal Rp 51.300 tapi retur elektronik tinggi; cukup di keranjang |
| TV 55" (5,5%) | Rp 286.000 besar, tapi butuh 1 penjualan per 18–30 video |

---

## 3. Delapan belas peluang, dikelompokkan

### Tier inti (3) — skor ≥ 65
| # | Produk | Harga riil | Tarif | Komisi/penjualan | Skor |
|---|---|---|---|---|---|
| 1 | **Sofa DOOMIS 3 seater** (katalog #2) | Rp 1.430.630 | 15,50% | **Rp 221.740** | 80 |
| 2 | **Lemari besi Pandora 2 pintu** (katalog #3) | Rp 1.999.500 | 6,15% | **Rp 123.000** | 70 |
| 3 | **Kasur — 6 varian** (katalog #4, 9, 10, 11, 16, 17) | Rp 629rb–1,79 jt | 5,44–14,11% | **rata Rp 111.347** | 69 |

### Tier pendukung (7) — skor 48–64
| # | Produk | Tarif | Komisi/penjualan | Skor |
|---|---|---|---|---|
| 4 | Rak piring NAIBA 5 susun (#5) | 8,67% | Rp 51.804 | 61 |
| 5 | Kursi kerja VeloMax (#14) | 8,55% | Rp 74.193 | 59 |
| 6 | Lemari plastik susun 4 tingkat *(benchmark)* | 8–15% | ±Rp 46.000 | 57 |
| 7 | Mesin cuci mini PANDAGOMA (#18) | 15,37% | Rp 47.450 | 56 |
| 8 | Kitchen sink FOGFIT *(perlu dicek)* | 8–12% | ±Rp 125.000 | 56 |
| 9 | Xiaomi Dehumidifier Lite 12L (#19) | 2,74% | Rp 51.300 | 53 |
| 10 | Meja komputer GTGaming (#8) | 7,29% | Rp 34.184 | 48 |

### Tier pelengkap (8) — skor < 48
Meja makan rotan (#12, Rp17.000) · vacuum kasur UV · rak sudut beroda (Rp18.750) · penjepit seprai (Rp8.250) ·
organizer bawah wastafel · rak dapur adjustable · lampu LED sensor · karpet kamar. Semuanya **isi keranjang**, bukan konten utama.

> Daftar lengkap dengan harga, komisi, bukti permintaan, risiko, dan format konten ada di aplikasi — satu kartu per produk.

---

## 4. Rencana 4 pekan (15 Des 2026 – 11 Jan 2027)

Kapasitas yang dipakai: **4 slot/hari** (11.00 · 13.00 · 19.30 · 21.00 dari `lib/jadwal.ts`), dikurangi 20%
hari libur/realisasi → **22 slot/pekan**.

### Alokasi slot per tier
| Tier | Porsi | Alasan |
|---|---|---|
| inti | 40% | komisi nominal terbesar — menutup biaya produksi |
| pendukung | 35% | butuh 2–3 konten untuk membuktikan konversi |
| pelengkap | 25% | menarik audiens & mengisi keranjang video lain |

### Pekan demi pekan

| Pekan | Tanggal | Fokus | Target | Indikator berhenti/lanjut |
|---|---|---|---|---|
| **1** | 15–21 Des | Panen aset: sofa, lemari besi, rak piring (semua sudah punya tarif riil) | 9 konten baru (p22–p25, p30) + 4 ulangan = 13 | ≥1 penjualan sofa & lemari; CTR keranjang ≥1,5%. Kalau nol → masalah di penawaran, bukan produk |
| **2** | 22–28 Des | Uji kasur Inoac 180×200 & kursi VeloMax + penjepit seprai sebagai pelengkap | 10 konten (p26–p29, p33) + 3 ulangan | waktu tonton ≥8 dtk untuk video 15 dtk; ≥1 penjualan kasur |
| **3** | 29 Des–4 Jan | Buka dapur & kamar mandi: sink FOGFIT, dehumidifier, lemari plastik | 10 konten (p31, p32, p34, p35) + 2 ulangan pemenang | biaya per penjualan ≤Rp250.000 (kalau pakai iklan); rasio simpan ≥2% |
| **4** | 5–11 Jan | Konsolidasi: ulangi 3 konten dengan penjualan tertinggi (bukan tayangan tertinggi) | 12 konten, 70% ulangan + 30% uji 2 produk baru | komisi bersih ≥Rp1.000.000; ≥2 produk terbukti. Lalu putuskan siklus 30 hari berikutnya |

### Aturan berhenti (tidak dinegosiasikan)
- Produk dengan **<10 klik keranjang dalam 4 konten** → dihentikan, slotnya dialihkan.
- Produk tier *pelengkap* tidak pernah jadi konten utama — hanya masuk keranjang video produk inti.
- **Satu produk baru per pekan**, bukan lima. Kalau pekan 1 gagal, pekan 2 mengulang angle, bukan ganti produk.

---

## 5. Hitungan realistis: Rp 1 juta/bulan itu berapa video?

| Asumsi | Nilai | Kalau ternyata lebih buruk |
|---|---|---|
| Klik keranjang per konten | 60 | 20 (kalau tayangan <1.000) |
| Konversi klik → beli | 3% | 1% |
| Penjualan per konten | 1,8 | 0,2 |
| Komisi rata-rata per penjualan (ditimbang skor) | ±Rp57.000 | Rp45.000 (produk murah) |
| Konten/bulan (4 slot × 26 hari) | 104 | 104 |
| **Komisi/bulan** | **±Rp10,7 juta** | **±Rp1,19 juta** |

Artinya: dengan 3% konversi, target Rp 1 jt/bulan tercapai dari **±5–8 penjualan/bulan** kalau yang dijual produk tier inti
(komisi Rp128rb–212rb) — realistis. Dengan komisi rata-rata semua peluang (Rp65rb), butuh ±15 penjualan.
Dengan 1% konversi, butuh **±22 penjualan/bulan** — masih mungkin, tapi hanya kalau produk inti (komisi
>Rp100rb) yang dijual, bukan organizer.

**Angka di atas asumsi, bukan janji.** Ganti setelah 2 pekan dengan data dashboard Anda: klik keranjang
per video dan konversi aktual ada di Affiliate Center → Analitik.

---

## 6. Prompt: 16 naskah baru (p22–p37) untuk 12 produk

Semua prompt mengikuti 5 komponen wajib dan langsung terhubung ke **Studio Video**:

| Produk | Prompt | Angle |
|---|---|---|
| Lemari besi Pandora | p22 · 15 dtk · Demo | lemari kayu tahun ke-3 vs lemari besi |
| Lemari besi Pandora | p23 · 10 dtk · Problem-Solusi | kamar kos 3×3 vs tumpukan baju di kursi |
| Sofa DOOMIS | p24 · 15 dtk · Problem-Solusi | ruang tamu 3×3 — sofa 3 seater muat? |
| Sofa DOOMIS | p25 · 10 dtk · Harga | sofa Rp1 jutaan: yang tidak diceritakan |
| Kasur Inoac D23 | p26 · 15 dtk · Perbandingan | Rp1,8 jt vs Rp3 jt: yang mahal menang di mana |
| Kasur Avenco | p27 · 10 dtk · Peringatan | beli 160 tanpa ukur = salah beli |
| Kursi VeloMax | p28 · 15 dtk · Demo | duduk 8 jam: kursi makan vs kursi kerja |
| Kursi VeloMax | p29 · 10 dtk · Peringatan | kursi Rp800rb yang patah bulan ke-4 |
| Rak piring NAIBA | p30 · 10 dtk · Problem-Solusi | wastafel penuh: berapa menit beres? |
| Mesin cuci mini | p31 · 15 dtk · Perbandingan | cuci tangan vs mesin mini: 3 kemeja |
| Lemari plastik susun | p32 · 10 dtk · Demo | rakit 10 menit tanpa alat |
| Rak sudut beroda | p33 · 10 dtk · Problem-Solusi | sudut 50 cm jadi tempat penyimpanan |
| Sink FOGFIT | p34 · 15 dtk · Perbandingan | dapur satu wastafel kecil |
| Dehumidifier | p35 · 15 dtk · Problem-Solusi | kenapa kasur selalu lembap |
| Vacuum kasur UV | p36 · 10 dtk · Demo | kasur "bersih" setelah divacuum |
| Lampu sensor LED | p37 · 10 dtk · Demo | lemari gelap jam 5 pagi (tanpa VO) |

Total prompt di aplikasi sekarang: **37** (10 inti + 11 tambahan + 16 riset) untuk 25 produk.

**Prinsip penulisan prompt riset ini:**
1. Hook = masalah yang dialami, bukan nama produk.
2. Satu konten = satu keberatan ("tidak muat", "tidak bisa rakit", "murah berarti jelek").
3. Jujur soal batasan (sink butuh tukang; mesin mini bukan pengganti mesin cuci) — menurunkan retur.
4. Tidak ada klaim kesehatan (vacuum UV: tampilkan debu, bukan "bunuh tungau").

---

## 7. Yang harus Anda lakukan sebelum merekam

1. **Buka 3 produk tier inti di Affiliate Center** → catat tarif & komisi aktual. Kalau beda dari dokumen ini, angka Anda yang benar.
2. **Cek rating toko ≥4,5 dan ulasan foto.** Produk furnitur tanpa ulasan foto = risiko retur tinggi.
3. **Rekam p22, p24, p26 lebih dulu** — tiga ini memakai aset yang sudah ada (lemari, sofa, kasur).
4. **Masukkan hasilnya ke Input Data** (Ctrl+V dari dashboard) supaya halaman Jadwal menutup slot sendiri.
5. Setelah 2 pekan, buka tab **Rencana 4 pekan** dan ganti asumsi konversi dengan angka dashboard Anda.

---

## 8. Batas kejujuran dokumen ini

| Klaim | Status |
|---|---|
| Tarif komisi per produk akun Anda | **Terverifikasi** — dari 20 baris tarif riil (`katalog.ts`) |
| Rentang komisi pasar per kategori | **Benchmark** — sumber publik, bukan tarif produk tertentu |
| Pertumbuhan kategori (organizer 8–15%, kamar 4,95%) | **Laporan riset pihak ketiga** — arahnya bisa benar, angkanya perkiraan |
| GMV per produk di pasar Indonesia | **Tidak tersedia** — tidak dipakai dalam skor |
| Konversi 3% & 60 klik/konten | **Asumsi** — ganti setelah 2 pekan dengan data sendiri |
| Bukti "produk ini pernah laku" | **Sebagian** — hanya beberapa produk punya bukti penjualan publik; sisanya penilaian |

Dokumen ini tidak memuat angka penjualan yang saya karang. Kalau sebuah angka tidak bisa saya tunjukkan
sumbernya, angka itu tidak masuk hitungan skor.

---

## 9. Peta file

| File | Isi |
|---|---|
| `app/src/data/risetPasar.ts` | 18 peluang, skor, tier, temuan, asumsi, sumber |
| `app/src/data/rencanaRiset.ts` | rencana 4 pekan, alokasi slot, produk yang ditunda, cek realistis |
| `app/src/data/promptsRiset.ts` | 16 prompt (p22–p37) + peta SKU baru |
| `app/src/data/kandidat.ts` | +8 kandidat baru (k18–k25) |
| `app/src/pages/RisetProduk.tsx` | halaman 4 tab: Peluang · Kandidat · Rencana · Sumber |
| `docs/08-rencana-produk-affiliate.md` | dokumen ini |
