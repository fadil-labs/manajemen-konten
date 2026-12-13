/**
 * TIKTOK AFFILIATE — DATA RIil dari dashboard (bukan benchmark).
 *
 * Sumber: ekspor `affiliate_orders_7718632289907689217.xlsx` + 21 screenshot
 * dashboard "Video" dan "Produk" untuk 1–12 Des 2026.
 * File asli disimpan di `data-riil/` (lihat README di folder itu).
 *
 * Mengapa file ini ada: seluruh angka katalog/riset sebelumnya adalah tarif
 * di layar produk (apa yang DIJANJIKAN). File ini adalah yang SUDAH TERJADI:
 * 148 pesanan dengan status pembayaran, GMV, dan komisi yang benar-benar
 * dibayar. Dua hal itu sering jauh berbeda, dan selisihnya adalah pelajaran
 * paling mahal di akun ini.
 *
 * ATURAN ANGKA
 *  - `gmv`        = jumlah GMV semua pesanan (termasuk yang batal).
 *  - `komisi`     = Total penghasilan akhir (hanya yang sudah dibayar).
 *  - `komisiPotensi` = Perkiraan komisi bila semua pesanan lunas. Dipakai
 *    hanya untuk menunjukkan "yang hilang", bukan untuk proyeksi.
 *  - Rate efektif  = komisi ÷ GMV. Ini angka yang harus dipakai memilih
 *    produk, bukan tarif di layar.
 */

export type StatusBayar = 'Sudah dibayar' | 'Dalam proses' | 'AwaitingPayment' | 'Tidak memenuhi syarat'

export interface ProdukRiil {
  /** ID produk TikTok — dipakai untuk semua link */
  pid: string
  /** ID SKU varian (bisa berbeda per ukuran) */
  sku: string
  nama: string
  toko: string
  /** tarif yang tertulis di pesanan, mis. 4% / 8,5% */
  tarif: number[]
  gmv: number
  /** komisi yang benar-benar dibayar */
  komisi: number
  /** komisi bila semua pesanan lunas */
  komisiPotensi: number
  pesanan: number
  unit: number
  bayar: number
  batal: number
  proses: number
  /** ID konten yang menghasilkan pesanan terbanyak */
  kontenUtama: string
  kategori: 'kasur' | 'sofa' | 'tv' | 'elektronik' | 'dapur' | 'pendingin' | 'mesin-cuci'
}

/** 20 produk yang benar-benar menghasilkan pesanan, urut GMV */
export const produkRiil: ProdukRiil[] = [
  {
    pid: '1729984191166646500',
    sku: '1729984197794040036',
    nama: 'Kasur Busa Muat Tiga Orang 180×140×10',
    toko: 'Azzam Foam',
    tarif: [4, 8.5],
    gmv: 32121356,
    // 678.495 = uang bersih yang diterima (44 dari 96 pesanan lunas).
    // komisiPotensi dihitung dari "Perkiraan komisi standar + Iklan Toko":
    // bila 35 pesanan batal ikut lunas → Rp 1.532.136 (rate 4,77%).
    // Kolom "Perkiraan acuan komisi" di ekspor = HARGA, bukan komisi.
    komisi: 678495,
    komisiPotensi: 1532136,
    pesanan: 96,
    unit: 99,
    bayar: 44,
    batal: 35,
    proses: 17,
    kontenUtama: '7676285376478121234',
    kategori: 'kasur',
  },
  {
    pid: '1736687400599914477',
    sku: '1736687909081286637',
    nama: 'Samsung 32" HD TV HE501',
    toko: 'Samsung Official Store',
    tarif: [3],
    gmv: 18093289,
    komisi: 0,
    komisiPotensi: 534682,
    pesanan: 7,
    unit: 7,
    bayar: 0,
    batal: 5,
    proses: 2,
    kontenUtama: '7702681055320378630',
    kategori: 'tv',
  },
  {
    pid: '1729927730938611225',
    sku: '1735269469427500569',
    nama: 'Xiaomi TV A 43" FHD 2026',
    toko: 'Xiaomi Indonesia',
    tarif: [1],
    gmv: 17029390,
    komisi: 29231,
    komisiPotensi: 168408,
    pesanan: 6,
    unit: 6,
    bayar: 1,
    batal: 3,
    proses: 2,
    kontenUtama: '7712143285841710357',
    kategori: 'tv',
  },
  {
    pid: '1729916104977450521',
    sku: '1735358360141465113',
    nama: 'Xiaomi Google TV A 32 2026',
    toko: 'Xiaomi Indonesia',
    tarif: [1],
    gmv: 6227173,
    komisi: 39543,
    komisiPotensi: 62752,
    pesanan: 3,
    unit: 3,
    bayar: 2,
    batal: 1,
    proses: 0,
    kontenUtama: '7705331873412599048',
    kategori: 'tv',
  },
  {
    pid: '1731298791352534553',
    sku: '1735388205857343001',
    nama: 'Xiaomi TV A Pro 55 2026',
    toko: 'Xiaomi Indonesia',
    tarif: [1],
    gmv: 5211111,
    komisi: 0,
    komisiPotensi: 51579,
    pesanan: 1,
    unit: 1,
    bayar: 0,
    batal: 0,
    proses: 1,
    kontenUtama: '7716837093439180084',
    kategori: 'tv',
  },
  {
    pid: '1729605464120986582',
    sku: '1729605464121052118',
    nama: 'Kasur Inoac D23 EON 180×200×30',
    toko: 'KURNIA JAYA FOAM',
    tarif: [10],
    gmv: 4038382,
    komisi: 0,
    komisiPotensi: 399840,
    pesanan: 2,
    unit: 2,
    bayar: 0,
    batal: 0,
    proses: 2,
    kontenUtama: '7715632338041933077',
    kategori: 'kasur',
  },
  {
    pid: '1733294194918786938',
    sku: '1734626889699395450',
    nama: '[COD] Popsofa Sofa Kepadatan Tinggi',
    toko: 'Popsofa & Kasur',
    tarif: [2, 8],
    gmv: 3783662,
    komisi: 0,
    komisiPotensi: 187490,
    pesanan: 2,
    unit: 2,
    bayar: 0,
    batal: 1,
    proses: 1,
    kontenUtama: '7715614563823176980',
    kategori: 'sofa',
  },
  {
    pid: '1737790556795601990',
    sku: '1737790663666795590',
    nama: 'HAN RIVER Blender Hand 3in1 22000 RPM',
    toko: 'HANRIVER',
    tarif: [3, 6],
    gmv: 2729699,
    komisi: 0,
    komisiPotensi: 103664,
    pesanan: 11,
    unit: 11,
    bayar: 0,
    batal: 3,
    proses: 8,
    kontenUtama: '7717694129249029396',
    kategori: 'dapur',
  },
  {
    pid: '1736030128690661357',
    sku: '1736533749249574893',
    nama: 'Samsung Mesin Cuci WA80H Top Load 8kg',
    toko: 'Samsung Official Store',
    tarif: [3],
    gmv: 2440463,
    komisi: 0,
    komisiPotensi: 72489,
    pesanan: 1,
    unit: 1,
    bayar: 0,
    batal: 1,
    proses: 0,
    kontenUtama: '7710438602769026324',
    kategori: 'mesin-cuci',
  },
  {
    pid: '1737202906939819067',
    sku: '1737203374637351995',
    nama: 'AQUA AQW 77D Mesin Cuci 7kg',
    toko: 'A1 Electronic',
    tarif: [2],
    gmv: 1986024,
    komisi: 0,
    komisiPotensi: 39327,
    pesanan: 1,
    unit: 1,
    bayar: 0,
    batal: 1,
    proses: 0,
    kontenUtama: '7713170993023438101',
    kategori: 'mesin-cuci',
  },
  {
    pid: '1732362475099554932',
    sku: '1732362511454012532',
    nama: 'COOCAA 32" HD Smart LED TV 32S3U',
    toko: 'Coocaa Indonesia Official',
    tarif: [1],
    gmv: 1690453,
    komisi: 0,
    komisiPotensi: 16895,
    pesanan: 1,
    unit: 1,
    bayar: 0,
    batal: 0,
    proses: 1,
    kontenUtama: '7716475649166232853',
    kategori: 'tv',
  },
  {
    pid: '1731167476267648830',
    sku: '1739044488546584382',
    nama: 'SOSEKI Soy Milk Maker 1.0L',
    toko: 'SOSEKI Official Store',
    tarif: [3, 10],
    gmv: 1357230,
    komisi: 0,
    komisiPotensi: 87696,
    pesanan: 2,
    unit: 2,
    bayar: 0,
    batal: 0,
    proses: 2,
    kontenUtama: '7717515583515905332',
    kategori: 'dapur',
  },
  {
    pid: '1731366368923387025',
    sku: '1736155981864010897',
    nama: 'HETCH V10 Wet & Dry Vacuum Cleaner',
    toko: 'Hetch Indonesia',
    tarif: [5],
    gmv: 1344600,
    komisi: 33565,
    komisiPotensi: 67130,
    pesanan: 2,
    unit: 2,
    bayar: 1,
    batal: 1,
    proses: 0,
    kontenUtama: '7713915665593208072',
    kategori: 'elektronik',
  },
  {
    pid: '1729583601521756430',
    sku: '1738508607601739022',
    nama: 'PROGAS Kompor Tanam Kaca 2 Tungku',
    toko: 'Garansi Elektronik',
    tarif: [5],
    gmv: 904150,
    komisi: 0,
    komisiPotensi: 44195,
    pesanan: 2,
    unit: 2,
    bayar: 0,
    batal: 0,
    proses: 2,
    kontenUtama: '7710778045577039105',
    kategori: 'dapur',
  },
  {
    pid: '1736264277160461382',
    sku: '1736264289906689094',
    nama: 'HAN RIVER Humidifier Diffuser 1.3L',
    toko: 'HANRIVER',
    tarif: [6],
    gmv: 742531,
    komisi: 38367,
    komisiPotensi: 42777,
    pesanan: 7,
    unit: 7,
    bayar: 3,
    batal: 4,
    proses: 0,
    kontenUtama: '7689118376358104372',
    kategori: 'pendingin',
  },
  {
    pid: '1730782494042850622',
    sku: '1736965049826772286',
    nama: 'PACPIE Bracket Standing TV 32–75"',
    toko: 'PACPIE',
    tarif: [6],
    gmv: 446556,
    komisi: 0,
    komisiPotensi: 26528,
    pesanan: 1,
    unit: 1,
    bayar: 0,
    batal: 0,
    proses: 1,
    kontenUtama: '7717628547409415444',
    kategori: 'elektronik',
  },
  {
    pid: '1729576639090428759',
    sku: '1729576639090494295',
    nama: 'Sharp Rice Cooker KS-N18MG 1.8L',
    toko: 'Sajun Electronic',
    tarif: [5],
    gmv: 319900,
    komisi: 0,
    komisiPotensi: 15945,
    pesanan: 1,
    unit: 1,
    bayar: 0,
    batal: 1,
    proses: 0,
    kontenUtama: '7691244604460469524',
    kategori: 'dapur',
  },
  {
    pid: '1735368873218901564',
    sku: '1735427218570643004',
    nama: 'Kasur Busa Single 180×90×10',
    toko: 'Refan foam98',
    tarif: [3],
    gmv: 244420,
    komisi: 7257,
    komisiPotensi: 7257,
    pesanan: 1,
    unit: 1,
    bayar: 1,
    batal: 0,
    proses: 0,
    kontenUtama: '7696130425093164309',
    kategori: 'kasur',
  },
  {
    pid: '1729674333704390390',
    sku: '1729674532054730486',
    nama: 'Humidifier USB Mini',
    toko: 'Rumah Beruntung',
    tarif: [8],
    gmv: 45851,
    komisi: 0,
    komisiPotensi: 2960,
    pesanan: 1,
    unit: 1,
    bayar: 0,
    batal: 1,
    proses: 0,
    kontenUtama: '7694073776358657281',
    kategori: 'pendingin',
  },
]

/**
 * LINK PRODUK.
 *
 * Catatan penting: ID di atas adalah ID PRODUK TikTok Shop, bukan ID "item"
 * yang dipakai di URL tampilan. URL publik dijaga tetap generik (halaman
 * pencarian toko) dan menerima parameter `?q=` dari nama produk, jadi tidak
 * pernah ada link karangan yang berakhir 404.
 *
 * Kalau Anda sudah menyalin link afiliasi asli (bentuk `https://vt.tiktok.com/ZS...`),
 * tautan itu menang: simpan lewat `produk_alur.link_produk` atau tempel di
 * kolom "Link afiliasi" di halaman Katalog. Aplikasi memakai sumber pertama
 * yang tersedia.
 */
export function linkProduk(p: ProdukRiil): string {
  return `https://www.tiktok.com/search?q=${encodeURIComponent(p.nama + ' ' + p.toko)}`
}

/** link pencarian generik — aman untuk produk yang belum punya ID */
export function linkCari(q: string): string {
  return `https://www.tiktok.com/search?q=${encodeURIComponent(q)}`
}

/** link halaman toko (bisa dipakai untuk cek harga terkini) */
export function linkToko(p: ProdukRiil): string {
  return `https://www.tiktok.com/search?q=${encodeURIComponent(p.toko)}`
}

// ------------------------------------------------------------------ ringkasan

export const ringkasRiil = (() => {
  const gmv = produkRiil.reduce((s, p) => s + p.gmv, 0)
  const komisi = produkRiil.reduce((s, p) => s + p.komisi, 0)
  const potensi = produkRiil.reduce((s, p) => s + p.komisiPotensi, 0)
  const pesanan = produkRiil.reduce((s, p) => s + p.pesanan, 0)
  const unit = produkRiil.reduce((s, p) => s + p.unit, 0)
  const bayar = produkRiil.reduce((s, p) => s + p.bayar, 0)
  const batal = produkRiil.reduce((s, p) => s + p.batal, 0)
  return {
    gmv,
    komisi,
    potensi,
    pesanan,
    unit,
    bayar,
    batal,
    /** tarif efektif: komisi dibayar ÷ GMV */
    rateEfektif: komisi / gmv,
    /** tarif bila semua lunas */
    ratePotensi: potensi / gmv,
    /** berapa persen pesanan yang gagal dibayar */
    batalPct: batal / pesanan,
    aov: gmv / pesanan,
    hargaPerUnit: gmv / unit,
    /** komisi rata-rata per pesanan yang benar-benar dibayar */
    komisiPerPesanan: bayar > 0 ? komisi / bayar : 0,
  }
})()

/** produk dengan komisi yang benar-benar cair — ini yang layak diulang */
export const sudahMenghasilkan = produkRiil.filter((p) => p.komisi > 0)

/** produk besar tapi komisinya nol — pelajaran, bukan target */
export const jebakanGmv = produkRiil.filter((p) => p.gmv >= 1_000_000 && p.komisi === 0)

/**
 * Apa yang bisa dipelajari dari data ini. Ditulis sebagai kesimpulan yang
 * bisa dibantah, bukan slogan.
 */
export const temuanRiil: { judul: string; isi: string; nada: 'ok' | 'warn' | 'bad' | 'info' }[] = [
  {
    judul: 'Tarif di layar ≠ uang yang masuk',
    isi:
      `Rata-rata tarif di katalog 8,4%. Yang benar-benar cair dari 148 pesanan: ` +
      `${(ringkasRiil.rateEfektif * 100).toFixed(2)}% dari GMV. Bahkan bila semua pesanan lunas pun ` +
      `hanya ${(ringkasRiil.ratePotensi * 100).toFixed(2)}% — karena sebagian produk tarifnya cuma 1–3%. ` +
      `Angka 8,4% itu tidak pernah nyata di akun ini.`,
    nada: 'bad',
  },
  {
    judul: '39% pesanan tidak dibayar',
    isi:
      `${ringkasRiil.batal} dari ${ringkasRiil.pesanan} pesanan berstatus "Tidak memenuhi syarat". ` +
      `Artinya GMV besar tidak otomatis berarti komisi besar. Konten yang mendorong COD tanpa ` +
      `edukasi pembayaran menyumbang batal tinggi.`,
    nada: 'bad',
  },
  {
    judul: 'Satu video menghasilkan 70% komisi',
    isi:
      'Konten 7676285376478121234 (kasur 3 orang Azzam Foam) memberi 82 dari 96 pesanan produk itu ' +
      'dan menyumbang Rp 580.111 — 70% dari total komisi Rp 826.458. Rata-rata video lain di bawah ' +
      'Rp 20 rb. Menambah video baru tanpa mengulang pola ini adalah cara termahal untuk sibuk.',
    nada: 'ok',
  },
  {
    judul: 'TV menghasilkan GMV, bukan komisi',
    isi:
      'Samsung 32" GMV Rp 18,1 jt → komisi Rp 0. Xiaomi 43" GMV Rp 17,0 jt → komisi Rp 29.231 (0,17%). ' +
      'Tarif TV 1–3% dan hampir semua pesanan TV batal. Tiket besar ≠ komisi besar.',
    nada: 'warn',
  },
  {
    judul: 'Yang benar-benar bayar: kasur & alat kecil dapur',
    isi:
      'Kasur Azzam Foam (Rp 678.495), HETCH vacuum (Rp 33.565), humidifier HANRIVER (Rp 38.367), ' +
      'kasur single (Rp 7.257). Semuanya di bawah Rp 1,5 jt atau barang pakai-harian yang ' +
      'keputusannya cepat.',
    nada: 'ok',
  },
  {
    judul: 'Tayangan turun, GMV naik 282%',
    isi:
      '6–12 Des: 151 video, 68,2K tayangan, 23 unit → 6,6 video per penjualan. Dibanding pekan ' +
      'sebelumnya GMV +282% walau tayangan −23%. Artinya yang bekerja bukan jumlah video, tapi ' +
      'video yang tepat. (Angka 1–12 Des: 267 video, 136,5K tayangan, 27 unit.)',
    nada: 'info',
  },
]

/** efisiensi konten: berapa GMV yang dihasilkan per 1.000 tayangan */
export interface EfisiensiKonten {
  video: string
  judul: string
  tayangan: number
  gmv: number
  unit: number
  /**
   * GMV per 1.000 tayangan. PERINGATAN: video bertayangan sangat kecil
   * (27–100 views) menghasilkan angka puluhan juta yang menyesatkan —
   * lihat fungsi `gmvPerSeratus` untuk pembacaan yang lebih wajar.
   */
  gmvPer1k: number
}

/**
 * Angka dari screenshot dashboard "Video". Hanya video yang terbaca jelas;
 * ini sampel, bukan seluruh 267 video.
 */
export const efisiensiKonten: EfisiensiKonten[] = [
  { video: 'PACPIE bracket', judul: 'PACPIE Bracket Standing TV', tayangan: 100, gmv: 446556, unit: 1, gmvPer1k: 4465560 },
  { video: 'Xiaomi A43 26 Nov', judul: 'smart google tv Xiaomi TV A 43', tayangan: 375, gmv: 2900000, unit: 1, gmvPer1k: 7733333 },
  { video: 'Xiaomi A Pro 55', judul: 'Xiaomi TV A Pro 55 2026', tayangan: 2200, gmv: 5200000, unit: 1, gmvPer1k: 2363636 },
  { video: 'ubah ruangan', judul: 'Bagaimana rasanya mengubah ruangan', tayangan: 78, gmv: 2700000, unit: 1, gmvPer1k: 34615385 },
  { video: 'Samsung 32"', judul: 'TV 32 INCH SAMSUNG #smarttv', tayangan: 27, gmv: 2300000, unit: 1, gmvPer1k: 85185185 },
  { video: 'Inoac 160', judul: 'Kasur Busa Inoac D23 EON 160', tayangan: 4400, gmv: 4000000, unit: 2, gmvPer1k: 909091 },
  { video: 'kasur 26 Agt', judul: 'Kasur Busa Muat Tiga Orang', tayangan: 3800, gmv: 1800000, unit: 5, gmvPer1k: 473684 },
  { video: 'kasur 3 Des', judul: 'Kasur Busa Muat Tiga Orang (3 Des)', tayangan: 755, gmv: 348500, unit: 1, gmvPer1k: 461589 },
  { video: 'HAN RIVER', judul: 'HAN RIVER Blender Hand 3in1', tayangan: 4000, gmv: 1500000, unit: 6, gmvPer1k: 375000 },
  { video: 'blender 5 Des', judul: 'HAN RIVER Blender (5 Des)', tayangan: 24, gmv: 263600, unit: 1, gmvPer1k: 10983333 },
  { video: 'blender 4 Des', judul: 'HAN RIVER Blender (4 Des)', tayangan: 22, gmv: 256000, unit: 1, gmvPer1k: 11636364 },
  { video: 'HETCH 11 Des', judul: 'HETCH V10 Vacuum', tayangan: 84, gmv: 0, unit: 0, gmvPer1k: 0 },
  { video: 'SOSEKI 11 Des', judul: 'SOSEKI Soy Milk Maker', tayangan: 133, gmv: 0, unit: 0, gmvPer1k: 0 },
  { video: 'Xiaomi A Pro 43', judul: 'Xiaomi TV A Pro 43 QLED', tayangan: 87, gmv: 0, unit: 0, gmvPer1k: 0 },
]

/** GMV per 100 tayangan — lebih stabil untuk video bertayangan kecil */
export const gmvPerSeratus = (k: EfisiensiKonten) => k.gmv / Math.max(k.tayangan, 1) * 100

/**
 * Dashboard "Video" pekan berjalan. Dipakai untuk menampilkan konteks:
 * berapa banyak video yang harus dibuat untuk satu penjualan.
 */
export const dashboardPekan: {
  periode: string
  gmv: number
  tayangan: number
  video: number
  unit: number
  sku: number
  deltaGmv: string
  deltaTayangan: string
  deltaDari: string
}[] = [
  {
    periode: '6–12 Des 2026',
    gmv: 23500000,
    tayangan: 68200,
    video: 151,
    unit: 23,
    sku: 22,
    deltaGmv: '+282%',
    deltaTayangan: '−23,4%',
    /** dashboard menyebut "vs periode sebelumnya" tanpa menyebut rentangnya */
    deltaDari: 'vs pekan sebelumnya',
  },
  {
    periode: '1–12 Des 2026',
    gmv: 27600000,
    tayangan: 136500,
    video: 267,
    unit: 27,
    sku: 22,
    deltaGmv: '−41,3%',
    deltaTayangan: '−54,8%',
    deltaDari: 'vs 1–12 Nov',
  },
]

/** konversi kasar: berapa video untuk satu penjualan */
export const videoPerPenjualan = (() => {
  const d = dashboardPekan[0]
  return d.video / d.unit
})()

// ------------------------------------------------------- pencocokan ke katalog

/**
 * Pemetaan EKSPLISIT baris Katalog (20 produk "Produk show") ke produk riil
 * (19 produk yang pernah menghasilkan pesanan).
 *
 * Kenapa eksplisit, bukan pencocokan kata kunci: percobaan pertama memakai
 * irisan kata dan hasilnya salah pasang — DOOMIS Sofa tertaut ke Popsofa,
 * PANDAGOMA mesin cuci tertaut ke Samsung hanya karena sama-sama "mesin cuci".
 * Tautan salah lebih buruk daripada tidak ada tautan, jadi tabel ini ditulis
 * tangan dan hanya berisi pasangan yang benar-benar produk yang sama.
 *
 * `null` = tidak ada padanan riil. Baris itu tetap mendapat tombol "buka
 * produk" berupa pencarian nama+brand (selalu hidup), tanpa klaim apa pun.
 */
export const petaKatalog: Record<number, string | null> = {
  1: '1730782494042850622', // PACHE Bracket Standing TV → PACPIE Bracket
  2: null, // DOOMIS Sofa — belum pernah ada pesanan
  3: null, // Lemari Besi Pandora
  4: null, // iDCal Novila IceMint
  5: null, // NAIBA Dish Rack
  6: null, // ANTBOOK Lemari Tas
  7: null, // Okayama Blender (beda merek dari HAN RIVER)
  8: null, // GTGaming Meja Komputer
  9: null, // iDCal D40 20 cm
  10: null, // Mosswood Cool C1
  11: null, // iDCal D40 + bantal
  12: null, // Meja Makan Rotan
  13: null, // SANKEN SW-9000
  14: null, // VeloMax Kursi
  15: null, // Calic Lemari LUNA
  16: '1729605464120986582', // Inoac D23 180×200 → Inoac D23 EON 180×200×30
  17: null, // INoac D23 "Density 23" tanpa ukuran — varian tidak pasti, jangan ditautkan
  18: null, // PANDAGOMA mesin cuci mini
  19: null, // Xiaomi Dehumidifier (belum pernah terjual)
  20: null, // Ecohome Stand Mixer
}

/** cari produk riil untuk satu baris katalog, hanya lewat pemetaan eksplisit */
export function produkRiilUntukKatalog(no: number): ProdukRiil | undefined {
  const pid = petaKatalog[no]
  if (!pid) return undefined
  return produkRiil.find((p) => p.pid === pid)
}
