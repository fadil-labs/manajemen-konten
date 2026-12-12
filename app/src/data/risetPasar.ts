/**
 * Riset pasar 12 Des 2026 — peluang produk untuk niche HOME & LIVING.
 *
 * ATURAN KEJUJURAN DATA (sama seperti katalog.ts):
 *  1. Yang diambil dari akun Anda sendiri (screenshot "Produk show") adalah
 *     TARIF RIIL. Itu ada di src/data/katalog.ts.
 *  2. Angka di file ini adalah BENCHMARK PASAR dari sumber publik, bukan tarif
 *     akun Anda. Selalu ditandai `sumber` dan `statusVerifikasi`.
 *  3. `komisiPct` di sini adalah rentang komisi affiliate yang dipasang seller
 *     lain di pasar — bukan janji. Kalau Anda buka produk itu di Affiliate
 *     Center, angkanya bisa berbeda. Itulah kenapa ada `statusVerifikasi`.
 *  4. Tidak ada data GMV per produk yang bisa diverifikasi publik untuk pasar
 *     Indonesia. Karena itu skor di sini TIDAK memakai GMV, melainkan:
 *     tarif × harga (komisi nominal) × kecocokan niche × bukti permintaan.
 *
 * Sumber yang dipakai (semua diakses 12 Des 2026):
 *  - Komisi dinamis platform Indonesia 3–8% per kategori, batas Rp60.000/item
 *    (Bisnis.com, 17 Sep 2026 — aturan berlaku 16 Sep 2026).
 *  - Komisi affiliate diatur seller 1–80%; benchmark kategori (MediaLabs,
 *    Okt 2026; Short Form Nation, 2026; danacuan.id, 9 Jun 2026).
 *  - Tren kategori: home living masuk 5 niche paling dicari (MEA Digital /
 *    Kalodata, Sep 2026); Home Supplies median 8%, Furnitur 7% (MediaLabs).
 *  - Ukuran pasar: home furniture Indonesia USD 5,15 M 2026, online CAGR
 *    6,71% (Mordor Intelligence, Mar 2026).
 */

import { katalog } from './katalog'

export type StatusVerifikasi = 'terverifikasi' | 'benchmark' | 'perlu-cek'
export type Kategori =
  | 'Kasur & Kamar'
  | 'Penyimpanan'
  | 'Dapur'
  | 'Ruang Tamu'
  | 'Meja Kerja'
  | 'Kebersihan'
  | 'Dekorasi & Lampu'

export interface Peluang {
  id: string
  nama: string
  kategori: Kategori
  /** harga jual yang umum di pasar (Rp) — rentang, bukan harga satu listing */
  hargaMin: number
  hargaMax: number
  /** komisi affiliate yang umum dipasang seller (%) */
  komisiMinPct: number
  komisiMaxPct: number
  /**
   * status data:
   *  - terverifikasi: ada di tarif riil akun Anda (katalog.ts) DAN/ATAU
   *    punya konten/prompt di arsip.
   *  - benchmark: angka pasar publik, belum dicek di akun Anda.
   *  - perlu-cek: sinyal lemah / kategori baru, wajib dibuka dulu.
   */
  status: StatusVerifikasi
  /** bukti permintaan dari sumber publik, ditulis apa adanya */
  bukti: string
  /** kenapa cocok dengan niche yang sudah Anda kuasai */
  kaitanNiche: string
  /** risiko yang membuat produk ini bisa rugi waktu */
  risiko: string
  /** tipe konten yang paling mungkin menang untuk produk ini */
  formatKonten: string
  sumber: string
  /**
   * nomor baris di `katalog.ts` yang benar-benar memuat produk ini.
   * Kalau terisi, harga & komisi diambil dari tarif riil akun — bukan rentang
   * pasar. Ini yang membuat angka di halaman bisa diaudit.
   */
  riil?: number[]
}

/**
 * 18 peluang, disusun dari 3 lapis:
 *  A. produk yang sudah Anda punya tarifnya (katalog.ts) → naikkan prioritas
 *  B. kategori yang tumbuh di pasar tapi belum Anda sentuh
 *  C. produk murah bervolume sebagai pintu masuk audiens
 */
export const peluang: Peluang[] = [
  // ---------------------------------------------------------------- A. dekat tarif riil
  {
    id: 'r01',
    nama: 'Lemari Besi 2 Pintu Sliding (Pandora / Olymplast / Napolly)',
    kategori: 'Penyimpanan',
    hargaMin: 1_500_000,
    hargaMax: 3_200_000,
    komisiMinPct: 6,
    komisiMaxPct: 10,
    status: 'terverifikasi',
    bukti:
      'Di akun Anda lemari Pandora 2 pintu tercatat komisi 6,15% (Rp123.000). Seller lain memasang 6–10% untuk kelas produk sama.',
    kaitanNiche:
      'Sudah punya 1 konten lemari + prompt p05. Kategori penyimpanan adalah yang paling sering muncul di FYP home living 2026 (lemari besi/plastik susun).',
    risiko:
      'Ongkir berat & rawan penyok saat kirim → retur memotong komisi. Pilih seller yang punya garansi kirim.',
    formatKonten: 'Demo anti-rayap + uji ketuk, lalu before/after kamar',
    sumber: 'Tarif riil akun (12 Des 2026) + Bisnis.com 17 Sep 2026',
    riil: [3],
  },
  {
    id: 'r02',
    nama: 'Kasur Busa / Spring Bed (Inoac, Mosswood, Avenco, iDCal)',
    kategori: 'Kasur & Kamar',
    hargaMin: 833_000,
    hargaMax: 1_787_519,
    komisiMinPct: 5.44,
    komisiMaxPct: 14.11,
    status: 'terverifikasi',
    bukti:
      'Empat varian kasur di akun Anda: 5,44% · 6,54% · 11,44% · 14,07%. Tertinggi Rp251.500 per unit (Inoac 180×200).',
    kaitanNiche:
      'Niche terkuat Anda: 3 dari 20 produk tarif riil adalah kasur, dan kasur menyumbang komisi nominal terbesar kedua.',
    risiko:
      'Tiket Rp800rb–1,8 jt butuh konten pembanding, bukan sekadar review. Retur karena "tidak sesuai bayangan" lebih tinggi.',
    formatKonten: 'Uji tekan + banding ketebalan + hitung biaya per malam pemakaian',
    sumber: 'Tarif riil akun (12 Des 2026)',
    riil: [4, 9, 10, 11, 16, 17],
  },
  {
    id: 'r03',
    nama: 'Sofa 3 Seater / Sofa Bed Modular (DOOMIS)',
    kategori: 'Ruang Tamu',
    hargaMin: 1_100_000,
    hargaMax: 1_600_000,
    komisiMinPct: 15.5,
    komisiMaxPct: 15.5,
    status: 'terverifikasi',
    bukti:
      'DOOMIS 3 seater di akun Anda: 15,50% — tarif tertinggi dari 20 produk (Rp221.740/unit).',
    kaitanNiche:
      'Anda belum punya konten sofa padahal tarifnya paling tinggi. Ini peluang termurah: pakai aset yang sudah ada.',
    risiko:
      'Kompetitor kategori ruang tamu besar (furnitur lokal). Konten harus soal "muat ruangan kecil", bukan estetika.',
    formatKonten: 'Ukur ruang tamu 3×3 lalu buktikan sofa masuk + jadi kasur',
    sumber: 'Tarif riil akun (12 Des 2026)',
    riil: [2],
  },
  {
    id: 'r04',
    nama: 'Meja Komputer Gaming 120cm (GTGaming)',
    kategori: 'Meja Kerja',
    hargaMin: 400_000,
    hargaMax: 700_000,
    komisiMinPct: 7.29,
    komisiMaxPct: 7.29,
    status: 'terverifikasi',
    bukti: 'Di akun Anda 7,29% (Rp34.184). Rentang pasar meja komputer 6–9%.',
    kaitanNiche: 'Sudah punya prompt p07 + konten setup gaming. Audiens kerja-dari-rumah masih tumbuh (bedroom furniture CAGR 4,95%).',
    risiko: 'Nominal komisi kecil (Rp34rb) → butuh volume. Cocok untuk bundle dengan kursi.',
    formatKonten: 'Setup meja dari kosong → rakit → kerja 8 jam',
    sumber: 'Tarif riil akun + Mordor Intelligence Mar 2026',
    riil: [8],
  },
  {
    id: 'r05',
    nama: 'Kursi Kerja / Gaming (VeloMax, kursi ergonomis)',
    kategori: 'Meja Kerja',
    hargaMin: 700_000,
    hargaMax: 1_500_000,
    komisiMinPct: 8.55,
    komisiMaxPct: 8.55,
    status: 'terverifikasi',
    bukti: 'VeloMax di akun Anda 8,55% (Rp74.193).',
    kaitanNiche: 'Pasangan alami untuk meja GTGaming. Satu konten bisa menjual dua produk (bundle).',
    risiko: 'Pesaing padat & keluhan sandaran patah sering muncul di ulasan → cek rating toko dulu.',
    formatKonten: 'Uji duduk 8 jam vs kursi makan (keluhan punggung)',
    sumber: 'Tarif riil akun (12 Des 2026)',
    riil: [14],
  },
  {
    id: 'r06',
    nama: 'Rak Piring / Dish Rack 5 Susun (NAIBA)',
    kategori: 'Dapur',
    hargaMin: 400_000,
    hargaMax: 800_000,
    komisiMinPct: 8.67,
    komisiMaxPct: 8.67,
    status: 'terverifikasi',
    bukti: 'NAIBA di akun Anda 8,67% (Rp51.804).',
    kaitanNiche: 'Dapur sudah jadi isi konten Anda; rak piring adalah pembelian wajib rumah baru (FLPP >270rb unit).',
    risiko: 'Barang ringan tapi makan tempat kirim; sering berkarat pada model baja tipis.',
    formatKonten: 'Dari wastafel penuh → rak terisi 30 piring, hitung waktu beres-beres',
    sumber: 'Tarif riil akun + Alibaba Furniture Report Jul 2026',
    riil: [5],
  },

  // ---------------------------------------------------------------- B. tumbuh di pasar, belum disentuh
  {
    id: 'r07',
    nama: 'Lampu LED Sensor Gerak / Lampu Kabinet (tanpa bor)',
    kategori: 'Dekorasi & Lampu',
    hargaMin: 45_000,
    hargaMax: 150_000,
    komisiMinPct: 8,
    komisiMaxPct: 15,
    status: 'benchmark',
    bukti:
      'Termasuk produk home living dengan visual before/after paling kuat; dilaporkan jadi salah satu produk terlaris home organizer Jan 2026.',
    kaitanNiche: 'Tidak butuh ruangan besar — bisa direkam di kamar/lemari yang sudah Anda pakai untuk konten kasur.',
    risiko: 'Murah → komisi per unit kecil, dan kualitas baterai sering mengecewakan. Pakai untuk tarik audiens, bukan pendapatan utama.',
    formatKonten: 'Lemari gelap → sentuh → menyala (10 detik, tanpa bicara)',
    sumber: 'Jawa Pos (Trenggalek) 9 Mei 2026; RekapCepat Des 2025',
  },
  {
    id: 'r08',
    nama: 'Rak Sudut / Rak Susun 4 Tingkat Beroda',
    kategori: 'Penyimpanan',
    hargaMin: 50_000,
    hargaMax: 200_000,
    komisiMinPct: 10,
    komisiMaxPct: 20,
    status: 'benchmark',
    bukti:
      'Viral di TikTok Shop: banyak video rak susun beroda dengan 6–12 ribu suka; klaim promo 50 ribuan. Kategori organisasi rumah tumbuh dua digit (IndexBox, Mei 2026).',
    kaitanNiche: 'Satu adegan bisa menata kasur + lemari + dapur Anda sekaligus. Paling mudah dibuat dengan kamera HP.',
    risiko: 'Harga <Rp200rb → retur tinggi karena plastik tipis. Jangan janji "kuat".',
    formatKonten: 'Tumpuk 20 pakaian → dorong ke sudut kamar kos',
    sumber: 'TikTok discover (Okt–Nov 2026); IndexBox Mei 2026',
  },
  {
    id: 'r09',
    nama: 'Storage Organizer Bawah Wastafel (modular / laci tarik)',
    kategori: 'Dapur',
    hargaMin: 60_000,
    hargaMax: 250_000,
    komisiMinPct: 8,
    komisiMaxPct: 15,
    status: 'benchmark',
    bukti:
      'Segmen laci-tarik tumbuh 12–15% per tahun di Indonesia; 85% pasokan impor, artinya seller aktif cari afiliator (IndexBox, Mei 2026).',
    kaitanNiche: 'Sama seperti rak piring: dapur sudah jadi area konten Anda, dan ini masalah nyata (washtafel penuh).',
    risiko: 'Ukuran tidak cocok lemari wastafel → retur. Wajib sebut dimensi di video.',
    formatKonten: 'Bongkar isi bawah wastafel → susun ulang (30 detik)',
    sumber: 'IndexBox Mei 2026',
  },
  {
    id: 'r10',
    nama: 'Penjepit Seprai Anti-Slip (6–12 pcs)',
    kategori: 'Kasur & Kamar',
    hargaMin: 30_000,
    hargaMax: 80_000,
    komisiMinPct: 10,
    komisiMaxPct: 20,
    status: 'benchmark',
    bukti:
      'Masuk 30 produk baru terlaris TikTok Shop Indonesia (27 Sep 2026): 324 unit, Rp20,3 juta pendapatan dalam beberapa hari.',
    kaitanNiche: 'Langsung menempel ke konten kasur Anda — satu badan video bisa menjual kasur dan penjepitnya.',
    risiko: 'Nominal komisi sangat kecil (Rp3rb–8rb). Gunakan sebagai pelengkap keranjang, bukan konten utama.',
    formatKonten: 'Seprai lepas di tengah malam → pasang 4 penjepit → uji goyang',
    sumber: 'Jiyusen / ADULLUM 27 Sep 2026 (data FastMoss)',
  },
  {
    id: 'r11',
    nama: 'Mesin Cuci Mini Portabel / Portable Washing Machine (PANDAGOMA)',
    kategori: 'Kebersihan',
    hargaMin: 300_000,
    hargaMax: 600_000,
    komisiMinPct: 15.37,
    komisiMaxPct: 15.37,
    status: 'terverifikasi',
    bukti: 'Di akun Anda 15,37% (Rp47.450) — tarif tinggi tapi harga produk kecil.',
    kaitanNiche: 'Audiens kos/anak rantau yang sama dengan konten lemari & rak. Sudah ada di katalog Anda.',
    risiko: 'Kualitas pompa sering dikeluhkan. Jangan pakai kata "pengganti mesin cuci".',
    formatKonten: 'Cuci 3 kemeja di kamar mandi kos, bandingkan dengan cuci tangan',
    sumber: 'Tarif riil akun (12 Des 2026)',
    riil: [18],
  },
  {
    id: 'r12',
    nama: 'Rak Dapur Adjustable (tanpa bor, spring tension)',
    kategori: 'Dapur',
    hargaMin: 25_000,
    hargaMax: 120_000,
    komisiMinPct: 8,
    komisiMaxPct: 15,
    status: 'benchmark',
    bukti:
      'Disebut sebagai salah satu produk dengan nilai fungsional tertinggi di kategori peralatan rumah murah 2025–2026 (ulasan produk viral, Jun 2026).',
    kaitanNiche: 'Mudah direkam di dapur sempit, dan sering dibeli bersama rak piring.',
    risiko: 'Komisi per unit Rp2rb–18rb. Perlu volume atau bundling.',
    formatKonten: 'Kabinet kacau → pasang rak 3 tingkat → 1 tarikan rapi',
    sumber: 'Muraahstore Jun 2026',
  },

  // ---------------------------------------------------------------- C. tiket besar & pembeda
  {
    id: 'r13',
    nama: 'Meja Makan Rotan / Set 4 Kursi (tiket besar)',
    kategori: 'Ruang Tamu',
    hargaMin: 700_000,
    hargaMax: 900_000,
    komisiMinPct: 2.15,
    komisiMaxPct: 2.15,
    status: 'terverifikasi',
    bukti: 'Di akun Anda 2,15% (Rp17.000) — salah satu yang terendah. Ini contoh produk yang TIDAK layak diprioritaskan.',
    kaitanNiche: 'Ruang makan = 31% pasar furnitur, tapi tarif Anda terlalu kecil untuk menutup biaya produksi.',
    risiko: 'Komisi Rp17rb < estimasi biaya produksi Rp45rb → margin negatif per konten.',
    formatKonten: 'Hanya kalau dibundling dengan 2–3 produk lain dalam satu video',
    sumber: 'Tarif riil akun + Mordor Intelligence Mar 2026',
    riil: [12],
  },
  {
    id: 'r14',
    nama: 'Xiaomi Smart Dehumidifier Lite 12L',
    kategori: 'Kebersihan',
    hargaMin: 1_600_000,
    hargaMax: 2_100_000,
    komisiMinPct: 2.74,
    komisiMaxPct: 2.74,
    status: 'terverifikasi',
    bukti: 'Di akun Anda 2,74% (Rp51.300). Nominal cukup, persentase rendah.',
    kaitanNiche: 'Cocok untuk konten "kamar lembap & kasur berjamur" — audiens yang sama dengan kasur.',
    risiko: 'Tarif rendah. Tetap layak karena komisi nominal > biaya produksi, asal konten dibuat sekali untuk banyak produk.',
    formatKonten: 'Ukur kelembapan kamar → nyalakan 4 jam → bandingkan',
    sumber: 'Tarif riil akun (12 Des 2026)',
    riil: [19],
  },
  {
    id: 'r15',
    nama: 'Pembersih Kasur / Vacuum Bed UV (alat kebersihan kasur)',
    kategori: 'Kebersihan',
    hargaMin: 250_000,
    hargaMax: 700_000,
    komisiMinPct: 6,
    komisiMaxPct: 12,
    status: 'benchmark',
    bukti:
      'Format demo "debu keluar dari kasur" konsisten disebut sebagai pemicu pembelian impulsif; termasuk produk wellness-home yang diprediksi laris 2026.',
    kaitanNiche: 'Menempel langsung pada konten kasur — dan pasangan sempurna untuk kelembapan kamar.',
    risiko: 'Klaim UV membunuh tungau sering berlebihan. Tampilkan hasil debu, jangan klaim medis.',
    formatKonten: 'Kasur bersih → vacuum → filter penuh debu (close-up)',
    sumber: 'Jawa Pos 9 Mei 2026',
  },
  {
    id: 'r16',
    nama: 'Lemari Plastik Susun / Lemari Lipat (Naiba mahar, 4–5 tingkat)',
    kategori: 'Penyimpanan',
    hargaMin: 200_000,
    hargaMax: 600_000,
    komisiMinPct: 8,
    komisiMaxPct: 15,
    status: 'benchmark',
    bukti:
      'Salah satu produk home living paling sering muncul di FYP (lemari plastik susun, gorden anti debu, harga 50 ribuan); "lemari viral" jadi kata kunci pencarian.',
    kaitanNiche: 'Kamar kos = audiens inti Anda. Satu video bisa memakai kasur + lemari + rak sekaligus.',
    risiko: 'Plastik ringan sering rusak saat kirim. Pilih toko dengan rating ≥4,5 dan ulasan foto.',
    formatKonten: 'Rakit 10 menit tanpa alat → muat 40 potong baju',
    sumber: 'TikTok discover Nov 2026; Raja Kasur (Naiba) Des 2026',
  },
  {
    id: 'r17',
    nama: 'Kitchen Sink FOGFIT / sink multifungsi (tiket besar)',
    kategori: 'Dapur',
    hargaMin: 900_000,
    hargaMax: 1_600_000,
    komisiMinPct: 8,
    komisiMaxPct: 12,
    status: 'perlu-cek',
    bukti: 'Kandidat k12 di riset Anda memakai benchmark 10% — belum ada bukti tarif riil dari akun.',
    kaitanNiche: 'Ada di daftar kandidat Anda tapi belum punya konten. Sink = perbaikan dapur, tiket besar.',
    risiko: 'Pasang sink = urusan tukang. Konten harus jujur soal biaya pemasangan.',
    formatKonten: 'Dapur 1 wastafel kecil → lebih luas setelah ganti (before/after)',
    sumber: 'Benchmark internal kandidat (belum terverifikasi)',
  },
  {
    id: 'r18',
    nama: 'Karpet / Tikar Kamar Estetik 120×160 (pintu masuk audiens)',
    kategori: 'Dekorasi & Lampu',
    hargaMin: 60_000,
    hargaMax: 250_000,
    komisiMinPct: 10,
    komisiMaxPct: 18,
    status: 'perlu-cek',
    bukti:
      'Dekorasi kamar (karpet, lampu LED, wallpaper) disebut sebagai pendorong utama niche home living di TikTok Shop 2026 (MEA Digital, Sep 2026).',
    kaitanNiche: 'Sangat mudah direkam setelah kamar dirapikan dengan kasur & lemari Anda — satu set konten, banyak barang.',
    risiko: 'Kualitas warna sering beda dari foto → retur tinggi. Hindari klaim "tebal".',
    formatKonten: 'Kamar kosong → karpet + lampu → kamar "baru" (transisi 15 detik)',
    sumber: 'MEA Digital Sep 2026',
  },
]

/** Asumsi yang dipakai untuk menghitung target. Semua bisa Anda ubah di rencana. */
export const asumsi = {
  biayaProduksiPerKonten: 45_000,
  kontenPerHari: 4,
  hariKerjaPerBulan: 26,
  konversiKlikKeBeli: 0.03,
  klikPerTayangan: 0.02,
  tayanganRataPerKonten: 3_000,
  catatan:
    'Angka konversi & tayangan di atas dipakai hanya untuk menghitung berapa video yang dibutuhkan. Setelah 2 minggu, ganti dengan angka dari dashboard Anda sendiri.',
}

// ------------------------------------------------------------------ hitungan

const hargaTengah = (p: Peluang) => (p.hargaMin + p.hargaMax) / 2
const komisiTengahPct = (p: Peluang) => (p.komisiMinPct + p.komisiMaxPct) / 2

/** komisi nominal yang diharapkan per penjualan (di titik tengah rentang) */
export function komisiNominal(p: Peluang) {
  return Math.round((hargaTengah(p) * komisiTengahPct(p)) / 100)
}

/** baris tarif riil yang mendasari peluang ini (kosong kalau masih benchmark) */
export function tarifRiil(p: Peluang) {
  return (p.riil ?? []).map((no) => katalog.find((k) => k.no === no)).filter((k): k is NonNullable<typeof k> => !!k)
}

/**
 * Komisi nominal yang DIPAKAI untuk skor.
 * - kalau ada tarif riil → rata-rata komisi rupiah yang benar-benar tercatat
 * - kalau benchmark → titik tengah rentang pasar
 * Jadi "Rp per penjualan" di halaman selalu bisa dicocokkan dengan katalog.
 */
export function komisiAcuan(p: Peluang) {
  const riil = tarifRiil(p)
  if (riil.length) {
    const total = riil.reduce((a, k) => a + k.komisi, 0)
    return Math.round(total / riil.length)
  }
  return komisiNominal(p)
}

/** berapa penjualan/bulan untuk mencapai target (asumsi, bukan janji) */
export function penjualanUntukTarget(p: Peluang, targetRp = 1_000_000) {
  const per = komisiAcuan(p)
  return per > 0 ? Math.ceil(targetRp / per) : Infinity
}

/**
 * Skor kelayakan 0–100.
 *
 * Bobot sengaja dibuat sederhana dan bisa Anda bantah:
 *   komisi nominal 40% · kecocokan niche 25% · bukti permintaan 20% · kemudahan konten 15%
 * Tidak memakai GMV karena tidak ada data GMV per produk yang bisa diverifikasi.
 */
export function skorPeluang(p: Peluang) {
  const nominal = komisiAcuan(p)
  // Rp300rb ke atas dianggap maksimal (jarang, tiket besar premium)
  const sNominal = Math.min(1, nominal / 300_000)

  // kecocokan niche: kategori yang sudah punya aset/penonton Anda
  const bobotKategori: Record<Kategori, number> = {
    'Kasur & Kamar': 1,
    Penyimpanan: 1,
    Dapur: 0.9,
    'Ruang Tamu': 0.85,
    'Meja Kerja': 0.8,
    Kebersihan: 0.7,
    'Dekorasi & Lampu': 0.6,
  }
  const sNiche = bobotKategori[p.kategori]

  // bukti permintaan: terverifikasi > benchmark > perlu-cek
  const sBukti = p.status === 'terverifikasi' ? 1 : p.status === 'benchmark' ? 0.7 : 0.4

  // kemudahan konten: makin murah & kecil, makin mudah (tapi komisi kecil)
  const tengah = hargaTengah(p)
  const sKonten = tengah <= 300_000 ? 1 : tengah <= 900_000 ? 0.8 : 0.6

  const dasar = 100 * (0.4 * sNominal + 0.25 * sNiche + 0.2 * sBukti + 0.15 * sKonten)

  // Penalti ekonomi: kalau komisi per penjualan lebih kecil dari biaya bikin
  // satu konten (asumsi.biayaProduksiPerKonten), produknya tidak bisa jadi
  // konten utama — berapa pun bagusnya kecocokan niche.
  const faktor =
    nominal < 0.55 * asumsi.biayaProduksiPerKonten ? 0.6 : nominal < asumsi.biayaProduksiPerKonten ? 0.85 : 1

  return Math.round(dasar * faktor)
}

export type Tier = 'inti' | 'pendukung' | 'pelengkap'

/**
 * inti      = skor ≥ 65 → konten utama, dapat slot harian
 * pendukung = 48–64      → masuk keranjang video lain / konten uji
 * pelengkap = < 48       → hanya pelengkap keranjang, atau tunda
 */
export function tier(p: { skor: number }): Tier {
  if (p.skor >= 65) return 'inti'
  if (p.skor >= 48) return 'pendukung'
  return 'pelengkap'
}

export const peluangBerskor = peluang
  .map((p) => ({ ...p, skor: skorPeluang(p), komisiNominal: komisiAcuan(p) }))
  .sort((a, b) => b.skor - a.skor)

export const peluangBerskor2 = peluangBerskor.map((p) => ({ ...p, tier: tier(p) }))

/** konten utama — hanya yang lolos ambang ekonomi */
export const peluangPrioritas = peluangBerskor2.filter((p) => p.tier === 'inti')
export const peluangPendukung = peluangBerskor2.filter((p) => p.tier === 'pendukung')
export const peluangPelengkap = peluangBerskor2.filter((p) => p.tier === 'pelengkap')

// ------------------------------------------------------------------ statistik

export function statistikPeluang() {
  const n = peluang.length
  const nominal = peluang.map(komisiAcuan)
  const rata = Math.round(nominal.reduce((a, b) => a + b, 0) / n)
  const urut = [...nominal].sort((a, b) => a - b)
  const median = urut[Math.floor(n / 2)]
  const terverifikasi = peluang.filter((p) => p.status === 'terverifikasi').length
  const benchmark = peluang.filter((p) => p.status === 'benchmark').length
  const perluCek = peluang.filter((p) => p.status === 'perlu-cek').length
  const layak = peluang.filter((p) => komisiAcuan(p) >= 45_000).length
  const perKategori = new Map<Kategori, number>()
  peluang.forEach((p) => perKategori.set(p.kategori, (perKategori.get(p.kategori) ?? 0) + 1))
  return {
    n,
    rata,
    median,
    terverifikasi,
    benchmark,
    perluCek,
    layak,
    /** produk yang komisi nominalnya di bawah estimasi biaya produksi (Rp45rb) */
    rugi: peluang.filter((p) => komisiAcuan(p) < 45_000).length,
    perKategori: [...perKategori.entries()].sort((a, b) => b[1] - a[1]),
  }
}

// ------------------------------------------------------------------ temuan

export interface TemuanRiset {
  judul: string
  angka: string
  isi: string
  nada: 'baik' | 'awas' | 'netral'
}

export const temuanRiset: TemuanRiset[] = [
  {
    judul: 'Tarif furnitur anjlok, tapi komisi nominal tetap besar',
    angka: '2–6% vs median pasar 7–8%',
    isi:
      'Benchmark pasar menaruh furnitur di 7% (MediaLabs) dan perabot rumah 8%, sementara data tarif akun Anda menunjukkan meja rotan 2,15% dan mesin cuci 2,38%. Persentase kecil tidak otomatis buruk: 2,15% × Rp790.500 = Rp17.000, sedangkan 15,37% × Rp308.650 = Rp47.450. Yang menentukan hidup-mati adalah RUPIAH per penjualan, bukan angka persen di kartu produk.',
    nada: 'awas',
  },
  {
    judul: 'Batas komisi dinamis Rp60.000 mengubah matematika produk mahal',
    angka: '3–8% per kategori · cap Rp60.000',
    isi:
      'Sejak 16 Sep 2026 komisi dinamis platform dibatasi Rp60.000/item. Furnitur 6,5%, perlengkapan rumah tangga 8%, peralatan rumah tangga 6%. Artinya seller furnitur punya ruang lebih sempit untuk memberi komisi affiliate di tiket besar — salah satu alasan tarif Anda di produk >Rp1 jt sering cuma 5–7%. Balikkan logikanya: cari produk Rp300rb–900rb yang tarifnya 10%+, bukan TV Rp5 jt dengan 5,5%.',
    nada: 'awas',
  },
  {
    judul: 'Organizer & rak adalah pintu masuk audiens, bukan mesin uang',
    angka: 'Rp2.000–18.000 komisi/unit',
    isi:
      'Rak susun, penjepit seprai, dan organizer bawah wastafel adalah tiga produk home living yang paling sering muncul di FYP (dan kategori organizernya tumbuh 8–12%/tahun). Tapi komisinya Rp2rb–18rb per unit. Fungsinya menarik orang masuk, bukan membayar biaya produksi. Pasang sebagai produk pelengkap di keranjang, bukan bahan konten utama.',
    nada: 'netral',
  },
  {
    judul: 'Sofa Anda adalah peluang yang belum dipakai',
    angka: '15,50% · Rp221.740/unit',
    isi:
      'DOOMIS sofa punya tarif tertinggi dari 20 produk (15,50%) dan nominal kedua terbesar, tetapi belum ada satu pun prompt/konten untuknya. Sementara kategori ruang tamu = 31% pasar furnitur Indonesia dan sofa adalah kata kunci pencarian yang tumbuh 11% (Alibaba, Jul 2026). Ini kasus paling jelas: aset ada, konten nol.',
    nada: 'baik',
  },
  {
    judul: 'Kasur & kamar adalah kekuatan yang bisa diperlebar',
    angka: '6 varian · Rp34rb–251rb per penjualan',
    isi:
      'Enam varian kasur di tarif riil Anda punya rentang 5,44%–14,11% (tertinggi Rp251.500, Inoac 180×200). Kategori kamar tumbuh paling cepat (CAGR 4,95%, Mordor) karena kamar jadi ruang kerja. Kalau Anda menambah 3 produk kamar (lemari plastik susun, penjepit seprai, rak sudut), satu video kamar bisa memuat 4 keranjang sekaligus — jumlah komisi per video naik tanpa menambah jam kerja.',
    nada: 'baik',
  },
  {
    judul: 'Tiga produk harus Anda buang dari daftar prioritas',
    angka: 'meja rotan · dehumidifier · TV 55"',
    isi:
      'Meja rotan: Rp17.000/penjualan, di bawah estimasi biaya produksi Rp45.000. Dehumidifier: Rp51.300 tapi tarif 2,74% dan retur tinggi untuk elektronik. TV 55": nominal Rp286.000 memang besar, tapi 5,5% dari tiket Rp5,2 jt berarti Anda butuh 1 penjualan per 18–30 video untuk menutup biaya produksi. Ketiganya jangan dijadikan konten utama; cukup masuk keranjang di video lain.',
    nada: 'awas',
  },
]

// ------------------------------------------------------------------ anggapan

/** sumber publik yang dipakai — ditampilkan di halaman agar bisa diaudit */
export const sumberRiset = [
  {
    judul: 'Batas biaya komisi dinamis Rp60.000/item (berlaku 16 Sep 2026)',
    penerbit: 'Bisnis.com',
    tanggal: '17 Sep 2026',
    isi: 'Tarif 3–8% per kategori; furnitur 6,5%, perlengkapan rumah tangga 8%.',
  },
  {
    judul: 'Komisi affiliate best-seller per kategori (median 9%)',
    penerbit: 'MediaLabs Research',
    tanggal: 'Okt 2026',
    isi: 'Home Supplies median 8%, Furnitur 7%, Household Appliances 5%; 75% pendapatan di rentang 5–15%.',
  },
  {
    judul: 'Benchmark komisi open collaboration per kategori',
    penerbit: 'Short Form Nation',
    tanggal: 'Mei 2026',
    isi: 'Home & Kitchen: standar 10–12%, kompetitif 15–18%; retur 10–15% membuat komisi efektif naik.',
  },
  {
    judul: 'Rentang komisi TikTok Shop Affiliate Indonesia',
    penerbit: 'danacuan.id',
    tanggal: '9 Jun 2026',
    isi: 'Produk rumah tangga 5–12% (rata-rata 8%); perabot & furnitur 3–6% (rata-rata 4%).',
  },
  {
    judul: 'Niche paling dicari di TikTok Shop 2026',
    penerbit: 'MEA Digital Agency',
    tanggal: '24 Sep 2026',
    isi: 'Home living masuk lima niche teratas; konten menata kamar & transformasi dapur paling dicari.',
  },
  {
    judul: 'Pasar furnitur rumah Indonesia 2026',
    penerbit: 'Mordor Intelligence',
    tanggal: '15 Mar 2026',
    isi: 'USD 5,15 M (2026); kanal online CAGR 6,71%; ruang tamu & makan 31% pangsa; kamar tidur CAGR 4,95%.',
  },
  {
    judul: 'Pertumbuhan organizer rumah (slim hanging & bawah wastafel)',
    penerbit: 'IndexBox',
    tanggal: 'Mei 2026',
    isi: 'Organizer gantung 8–12%/tahun; laci tarik bawah wastafel 12–15%/tahun; 85% impor → seller butuh afiliator.',
  },
  {
    judul: '30 produk baru terlaris TikTok Shop Indonesia',
    penerbit: 'Data FastMoss (diolah Jiyusen/ADULLUM)',
    tanggal: '27 Sep 2026',
    isi: 'Penjepit seprai 324 unit/Rp20,3 jt; organizer & perlengkapan rumah masuk 30 besar.',
  },
]
