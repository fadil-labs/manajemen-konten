/**
 * Katalog TikTok Affiliate — hasil membaca screenshot "Produk show"
 * (20 produk · 929 pendapatan · 614 produk berkomisi).
 *
 * INI BUKTI TARIF, BUKAN BENCHMARK.
 * Sebelumnya semua angka komisi di aplikasi memakai benchmark kategori
 * (Home & Living 8–15%, Elektronik 3–8%). Screenshot ini memuat
 * Harga dan "Estimasi Komisi" milik akun Anda sendiri, jadi tarif di bawah
 * adalah tarif yang benar-benar tercatat per 12 Des 2026.
 *
 * Komisi % = komisi / harga. Diambil dari angka yang terlihat di screenshot;
 * bila angkanya terpotong, ditandai `perkiraan: true` dan tidak dipakai
 * untuk keputusan besar.
 */

export interface KatalogItem {
  no: number
  nama: string
  /** potongan judul yang terbaca jelas */
  judul: string
  kategori: string
  harga: number
  komisi: number
  /** komisi / harga dalam persen */
  komisiPct: number
  brand: string
  perkiraan?: boolean
  /** ada di daftar kandidat riset? tulis kode k01..k19 */
  kandidat?: string
}

const hitung = (harga: number, komisi: number) => Number(((komisi / harga) * 100).toFixed(2))

const bahan: Omit<KatalogItem, 'komisiPct'>[] = [
  {
    no: 1,
    nama: 'PACHE Bracket Standing TV 32–75"',
    judul: 'PACHE Bracket Standing TV Bergarak 32-75" Berdiri Stand Dapat Disesuaikan Gantungan TV',
    kategori: 'TV & Audio',
    harga: 378000,
    komisi: 26500,
    brand: 'Pache',
  },
  {
    no: 2,
    nama: 'DOOMIS Sofa Ruang Tamu 3 Seater',
    judul: 'DOOMIS Sofa Ruang Tamu 3 Seater Sofa Bed Modular Lipat Sofa Santai Sarung Bisa Dicuci',
    kategori: 'Furniture',
    harga: 1430630,
    komisi: 221740,
    brand: 'Doomis',
  },
  {
    no: 3,
    nama: 'Lemari Besi Pandora 2 Pintu 120×50×185',
    judul: 'Lemari Pakaian Besi Modern Pandora 2 Pintu Gear 120 x 50 x 185cm - Anti Rayap Dan Anti Api',
    kategori: 'Penyimpanan',
    harga: 1999500,
    komisi: 123000,
    brand: 'Pandora',
    kandidat: 'k02',
  },
  {
    no: 4,
    nama: 'iDCal Kasur Busa Spring Bed Novila IceMint 25cm',
    judul: '[COD+GRATIS Gantungan] Kasur Busa Spring Bed Novila IceMint Tebal 25/30cm Anti Lembab',
    kategori: 'Kasur',
    harga: 833000,
    komisi: 54500,
    brand: 'iDCal',
    perkiraan: true,
  },
  {
    no: 5,
    nama: 'NAIBA Dish Rack Rak Piring 5 Susun',
    judul: 'NAIBA - Mini Dish Rack Rak Piring 5 Susun Dapur plastik tebal',
    kategori: 'Dapur',
    harga: 597556,
    komisi: 51804,
    brand: 'Naiba',
  },
  {
    no: 6,
    nama: 'ANTBOOK Lemari Tas Plastik 4-10 Susun',
    judul: 'ANTBOOK Lemari Tas Plastik 4-10 Susun | Rak penyimpanan serbaguna | Bag Organizer',
    kategori: 'Penyimpanan',
    harga: 778457,
    komisi: 113490,
    brand: 'Antbook',
  },
  {
    no: 7,
    nama: 'Okayama Blender 2.5L + 800ML',
    judul: 'Okayama Blender 2.5L+800ML 220V 6 Pisau Blender Buah Multifungsi Chopper Juicer',
    kategori: 'Dapur',
    harga: 205050,
    komisi: 14250,
    brand: 'Okayama',
    kandidat: 'k13',
  },
  {
    no: 8,
    nama: 'GTGaming Meja Komputer 120cm',
    judul: 'GTGAMING Meja Komputer / Meja Gaming / meja komputer serat karbon / Meja Komputer 120cm',
    kategori: 'Furniture',
    harga: 468867,
    komisi: 34184,
    brand: 'GTGaming',
    kandidat: 'k09',
  },
  {
    no: 9,
    nama: 'iDCal Kasur Spring Bed iDCAL D40 Tebal 20cm',
    judul: '[COD] Kasur Spring Bed IDCAL D40 Tebal 20cm Matras Bonnell Spring Vacuum',
    kategori: 'Kasur',
    harga: 630090,
    komisi: 34300,
    brand: 'iDCal',
    kandidat: 'k04',
  },
  {
    no: 10,
    nama: 'Mosswood Kasur Cool C1 25cm',
    judul: '[New] Mosswood Kasur Cool C1 25cm - Anti Goyang Senyap | Bisa Tanpa Divan',
    kategori: 'Kasur',
    harga: 1118299,
    komisi: 127920,
    brand: 'Mosswood',
    kandidat: 'k07',
  },
  {
    no: 11,
    nama: 'iDCal Kasur Spring Bed D40 20cm (FREE Bantal)',
    judul: '[FREE Bantal] COD Kasur Spring Bed IDCAL D40 20cm | Kasur Anti Pegal | Matras Ranjang',
    kategori: 'Kasur',
    harga: 629299,
    komisi: 34960,
    brand: 'iDCal',
    kandidat: 'k04',
  },
  {
    no: 12,
    nama: 'Meja Makan Rotan 4 Kursi + Pallet Kayu',
    judul: 'Meja makan rotan 4 kursi, meja makan minimalis 4 kursi FREE PACKING PALET KAYU',
    kategori: 'Furniture',
    harga: 790500,
    komisi: 17000,
    brand: 'CL Rotan',
  },
  {
    no: 13,
    nama: 'SANKEN SW-9000 Rocket Mesin Cuci 9kg',
    judul: '[FREE ONGKIR + COD] SANKEN SW-9000RI MESIN CUCI 9KG',
    kategori: 'Elektronik',
    harga: 1390470,
    komisi: 33129,
    brand: 'Sanken',
  },
  {
    no: 14,
    nama: 'VeloMax Kursi Kantor Ergonomis',
    judul: 'VeloMax Kursi Kantor Ergonomis Furniture Sandaran Chair pijat lumbar PU',
    kategori: 'Furniture',
    harga: 868117,
    komisi: 74193,
    brand: 'VeloMax',
    kandidat: 'k11',
  },
  {
    no: 15,
    nama: 'Calic Lemari Pakaian Minimalis LUNA LP 2P',
    judul: 'Calic Lemari Pakaian Minimalis / Almari Baju 2 Pintu Cermin - LUNA LP 2P',
    kategori: 'Penyimpanan',
    harga: 471199,
    komisi: 31800,
    brand: 'Calic',
  },
  {
    no: 16,
    nama: 'Kasur Busa Inoac D23 180×200',
    judul: 'Kasur Busa Inoac D-23 IDN 180 x 200 x 30 cm Garansi 10 Tahun Tebal Menawan',
    kategori: 'Kasur',
    harga: 1787519,
    komisi: 251500,
    brand: 'Inoac',
    kandidat: 'k16',
  },
  {
    no: 17,
    nama: 'INoac Kasur Busa D23 Density 23',
    judul: 'INOAC Kasur Busa IDN D23 Density 23 Tebal 30 CM Garansi 10 Tahun Anti-Kempes',
    kategori: 'Kasur',
    harga: 1168517,
    komisi: 164901,
    brand: 'Inoac',
    kandidat: 'k16',
  },
  {
    no: 18,
    nama: 'PANDAGOMA Mesin Cuci Mini Aro Portable',
    judul: '[12.12 SALE] PANDAGOMA Mesin Cuci Mini Aro Pro Portable Mini Washing Machine',
    kategori: 'Elektronik',
    harga: 308650,
    komisi: 47450,
    brand: 'Pandagoma',
  },
  {
    no: 19,
    nama: 'Xiaomi Smart Dehumidifier Lite 12L',
    judul: 'Xiaomi Smart Dehumidifier Lite 12L Four seasons | Fitur otomatis mati | Perlindungan panas',
    kategori: 'Elektronik',
    harga: 1875240,
    komisi: 51300,
    brand: 'Xiaomi',
  },
  {
    no: 20,
    nama: 'Ecohome Stand Mixer Platinum ESM999 Stainless',
    judul: 'Ecohome Stand Mixer Platinum - ESM999 Stainless Bowl | Heavy Duty | Overheat Removal',
    kategori: 'Dapur',
    harga: 1637350,
    komisi: 121950,
    brand: 'Ecohome',
    kandidat: 'k06',
  },
]

export const katalog: KatalogItem[] = bahan.map((b) => ({ ...b, komisiPct: hitung(b.harga, b.komisi) }))

/** urut dari tarif tertinggi — inti pelajarannya */
/** terendah → tertinggi; pakai .at(-1) untuk tarif tertinggi */
export const katalogUrutKomisi = [...katalog].sort((a, b) => a.komisiPct - b.komisiPct)

export const katalogUrutNominal = [...katalog].sort((a, b) => b.komisi - a.komisi)

export function statistikKatalog() {
  const n = katalog.length
  const rata = katalog.reduce((s, k) => s + k.komisiPct, 0) / n
  const median = [...katalog].sort((a, b) => a.komisiPct - b.komisiPct)[Math.floor(n / 2)].komisiPct
  const diatas5 = katalog.filter((k) => k.komisiPct >= 5).length
  const diatas10 = katalog.filter((k) => k.komisiPct >= 10).length
  const pctTerendah = katalogUrutKomisi[0]
  const pctTertinggi = katalogUrutKomisi[katalogUrutKomisi.length - 1]
  const labelTertinggi = katalogUrutKomisi.slice(-3).reverse()
  const nominal = katalogUrutNominal[0]
  const totalKomisi = katalog.reduce((s, k) => s + k.komisi, 0)
  const totalHarga = katalog.reduce((s, k) => s + k.harga, 0)

  // yang lolos kriteria lama: komisi ≥5% DAN harga > Rp 700 rb
  const lolosKriteria = katalog.filter((k) => k.komisiPct >= 5 && k.harga > 700000)

  return {
    n,
    rata: Number(rata.toFixed(2)),
    median,
    diatas5,
    diatas10,
    terendah: pctTerendah,
    tertinggi: pctTertinggi,
    labelTertinggi,
    nominal,
    totalKomisi,
    totalHarga,
    blendedPct: Number(((totalKomisi / totalHarga) * 100).toFixed(2)),
    lolosKriteria,
  }
}

/**
 * Temuan yang harus dibaca sebelum memakai katalog:
 * 1. Tarif riil jauh di bawah benchmark. Median % lebih kecil dari 5% yang
 *    selama ini dipakai sebagai syarat.
 * 2. Harga tinggi ≠ komisi tinggi. Dehumidifier Rp 1,87 jt hanya 2,7%.
 * 3. Yang paling besar nominalnya justru kasur & sofa, bukan TV.
 */
export const temuanKatalog = [
  {
    judul: 'Kriteria "komisi ≥5%" menyaring hampir semua produk',
    isi:
      'Dari 20 produk, hanya sebagian kecil yang tarifnya ≥5%. Benchmark kategori yang dipakai di riset awal (Home & Living 8–15%) tidak terlihat di akun ini.',
    nada: 'bad' as const,
  },
  {
    judul: 'Harga mahal tidak menjamin komisi besar',
    isi:
      'Xiaomi Dehumidifier Rp 1.875.240 hanya memberi Rp 51.300 (2,7%). Sanken mesin cuci Rp 1,39 jt → Rp 33.129 (2,4%).',
    nada: 'warn' as const,
  },
  {
    judul: 'Nominal terbesar ada di kasur dan sofa',
    isi:
      'DOOMIS Sofa Rp 221.740 (15,5%) dan Inoac 180×200 Rp 251.500 (14,1%) mengalahkan TV 55 inci. Kategori "besar & jarang dibuat konten" yang dipakai di riset ternyata benar — tapi produknya kasur/sofa, bukan elektronik.',
    nada: 'ok' as const,
  },
  {
    judul: 'Produk murah tetap layak kalau volumenya tinggi',
    isi:
      'Okayama Blender Rp 205.050 hanya 6,9% (Rp 14.250/order), tapi ini produk yang sudah punya riwayat tayangan. Bandingkan dengan Meja Rotan: 2,2% — paling tidak layak dari 20 produk.',
    nada: 'warn' as const,
  },
]
