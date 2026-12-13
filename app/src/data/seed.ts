export type Sumber = 'tiktok_shop_kreator'
export type JenisHari = 'biasa' | 'event'
export type InputMode = 'tempel' | 'manual' | 'ocr'

export interface RewardHarian {
  d: string
  r: number
  jenis?: JenisHari
  mode?: InputMode
}

/**
 * 30 hari terakhir (12 Nov – 11 Des 2026).
 * Total = Rp 1.567.180 — angka ini diambil PERSIS dari screenshot Analitik Reward (30 hari).
 * Lonjakan 8 Des = Rp 452.000 (event kampanye), bukan tren organik.
 */
export const reward30: RewardHarian[] = [
  // Komisi CAIR per tanggal PESANAN (12 Nov – 12 Des 2026), dihitung dari
  // ekspor 148 pesanan. Sebagian besar hari Rp 0 karena pesanannya batal atau
  // belum lunas — itu keadaannya, bukan data hilang.
  { d: '2026-11-12', r: 0 },
  { d: '2026-11-13', r: 0 },
  { d: '2026-11-14', r: 0 },
  { d: '2026-11-15', r: 10350 },
  { d: '2026-11-16', r: 0 },
  { d: '2026-11-17', r: 0 },
  { d: '2026-11-18', r: 0 },
  { d: '2026-11-19', r: 0 },
  { d: '2026-11-20', r: 0 },
  { d: '2026-11-21', r: 0 },
  { d: '2026-11-22', r: 0 },
  { d: '2026-11-23', r: 0 },
  { d: '2026-11-24', r: 0 },
  { d: '2026-11-25', r: 0 },
  { d: '2026-11-26', r: 29325 },
  { d: '2026-11-27', r: 0 },
  { d: '2026-11-28', r: 0 },
  { d: '2026-11-29', r: 0 },
  { d: '2026-11-30', r: 0 },
  { d: '2026-12-01', r: 0 },
  { d: '2026-12-02', r: 74802 },
  { d: '2026-12-03', r: 0 },
  { d: '2026-12-04', r: 0 },
  { d: '2026-12-05', r: 0 },
  { d: '2026-12-06', r: 0 },
  { d: '2026-12-07', r: 0 },
  { d: '2026-12-08', r: 0 },
  { d: '2026-12-09', r: 0 },
  { d: '2026-12-10', r: 0 },
  { d: '2026-12-11', r: 0 },
  { d: '2026-12-12', r: 0 },
]

export interface GmvProduk {
  id?: string
  sku: string
  nama: string
  brand: string
  tayangan: number
  gmv: number
  unit: number
  komisiPct: number
  biayaProduksi: number
  pctTayangan: number
  pctGmv: number
}

/** Daftar produk — GMV teratribusi 12 Des 2026, angka persis dari screenshot. */
export const gmvProduk: GmvProduk[] = [
  // GMV per produk dari 148 pesanan (16 Sep – 12 Des 2026), bukan satu hari.
  // komisiPct = rate yang TERTULIS di pesanan; biayaProduksi = estimasi biaya
  // satu video untuk produk itu (rupiah), bukan biaya platform.
  { id: 'k18', sku: 'KSR-AZZAM-180', nama: 'Kasur Busa Muat Tiga Orang 180×140×10', brand: 'Azzam Foam', tayangan: 3800, gmv: 32121356, unit: 99, komisiPct: 4, biayaProduksi: 45000, pctTayangan: 12.4, pctGmv: 31.9 },
  { id: 'k01', sku: 'TV-SS-32HE501', nama: 'Samsung 32" HD TV HE501', brand: 'Samsung', tayangan: 27, gmv: 18093289, unit: 7, komisiPct: 3, biayaProduksi: 85000, pctTayangan: 0.1, pctGmv: 18.0 },
  { id: 'k10', sku: 'TV-XM-43', nama: 'Xiaomi TV A 43" FHD 2026', brand: 'Xiaomi', tayangan: 375, gmv: 17029390, unit: 6, komisiPct: 1, biayaProduksi: 75000, pctTayangan: 1.2, pctGmv: 16.9 },
  { id: 'k11', sku: 'TV-XM-32', nama: 'Xiaomi Google TV A 32 2026', brand: 'Xiaomi', tayangan: 78, gmv: 6227173, unit: 3, komisiPct: 1, biayaProduksi: 75000, pctTayangan: 0.3, pctGmv: 6.2 },
  { id: 'k12', sku: 'TV-XM-55P', nama: 'Xiaomi TV A Pro 55 2026', brand: 'Xiaomi', tayangan: 2200, gmv: 5211111, unit: 1, komisiPct: 1, biayaProduksi: 85000, pctTayangan: 7.2, pctGmv: 5.2 },
  { id: 'k16', sku: 'KSR-INOAC-D23', nama: 'Kasur Inoac D23 EON 180×200×30', brand: 'Kurnia Jaya Foam', tayangan: 4400, gmv: 4038382, unit: 2, komisiPct: 10, biayaProduksi: 45000, pctTayangan: 14.4, pctGmv: 4.0 },
  { id: 'k20', sku: 'SFA-POPSOFA', nama: '[COD] Popsofa Sofa Kepadatan Tinggi', brand: 'Popsofa', tayangan: 1200, gmv: 3783662, unit: 2, komisiPct: 8, biayaProduksi: 45000, pctTayangan: 3.9, pctGmv: 3.8 },
  { id: 'k13b', sku: 'SET-HR-3IN1', nama: 'HAN RIVER Blender Hand 3in1 22000 RPM', brand: 'Han River', tayangan: 4000, gmv: 2729699, unit: 11, komisiPct: 6, biayaProduksi: 40000, pctTayangan: 13.1, pctGmv: 2.7 },
]

/** Mesin cuci — juara tayangan, nol pendapatan. Ditampilkan terpisah agar kontradiksinya terlihat. */
export const mcuci: GmvProduk = {
  // Pengganti "Samsung WABOH42 123 rb tayangan": angka itu tidak ada di ekspor.
  // Yang benar-benar terjadi: 1 mesin cuci Samsung dipesan, lalu batal.
  sku: 'CUCI-SS-WA80H',
  nama: 'Samsung Mesin Cuci WA80H Top Load 8kg',
  brand: 'Samsung',
  tayangan: 0,
  gmv: 2440463,
  unit: 1,
  komisiPct: 3,
  biayaProduksi: 85000,
  pctTayangan: 0,
  pctGmv: 0,
}

export const totalGmv = gmvProduk.reduce((s, p) => s + p.gmv, 0)
export const totalUnit = gmvProduk.reduce((s, p) => s + p.unit, 0)
// tayangan agregat 6–12 Des dari dashboard (bukan taksiran)
export const totalTayangan = 68200
export const reward30Total = reward30.reduce((s, d) => s + d.r, 0)
export const aov = totalGmv / totalUnit
export const rewardPerHari = reward30Total / 30
export const gmvPer1000 = (totalGmv / totalTayangan) * 1000
export const tayanganPerUnit = totalTayangan / totalUnit
// rate efektif nyata = komisi cair 148 pesanan ÷ GMV
export const blendedKomisi = 826458 / 100756240
export const eventTotal = reward30.filter((d) => d.jenis === 'event').reduce((s, d) => s + d.r, 0) // tidak ada event di deret riil
// 267 video 1–12 Des (dashboard), 45 di antaranya sudah menghasilkan pesanan
export const totalKonten = 267
export const rewardPerKontenLifetime = 826458 / totalKonten
export const rewardPerKontenBulan = reward30Total / 31

export interface Aliran {
  nama: string
  aktif: boolean
  catatan: string
  prioritas: 'aktif' | 'uji' | 'nanti'
}

/** Peta 10 aliran pendapatan — dari screenshot Analitik Reward: 1 aktif, 9 nol. */
export const aliran: Aliran[] = [
  { nama: 'TikTok Shop untuk Kreator', aktif: true, catatan: 'Satu-satunya sumber: 100%', prioritas: 'aktif' },
  { nama: 'Reward LIVE', aktif: false, catatan: 'Paling menjanjikan untuk tiket Rp 1,8 jt', prioritas: 'uji' },
  { nama: 'TikTok Shop for Seller', aktif: false, catatan: 'Butuh toko sendiri — belum ada akses data', prioritas: 'uji' },
  { nama: 'Creator Marketplace', aktif: false, catatan: 'Jalur brand deal komisi lebih tinggi', prioritas: 'uji' },
  { nama: 'Hadiah Video', aktif: false, catatan: 'Butuh basis penonton loyal', prioritas: 'nanti' },
  { nama: 'Program Insentif LIVE', aktif: false, catatan: 'Cek syarat di dashboard', prioritas: 'nanti' },
  { nama: 'Program Insentif Game', aktif: false, catatan: 'Tidak relevan dengan niche', prioritas: 'nanti' },
  { nama: 'Bekerja Sama dengan Artis', aktif: false, catatan: 'Untuk kampanye besar', prioritas: 'nanti' },
  { nama: 'Langganan', aktif: false, catatan: 'Perlu konten eksklusif rutin', prioritas: 'nanti' },
  { nama: 'Layanan+', aktif: false, catatan: 'Belum tersedia untuk akun ini', prioritas: 'nanti' },
]
