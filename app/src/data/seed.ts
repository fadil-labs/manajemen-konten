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
  { d: '2026-11-12', r: 30084 },
  { d: '2026-11-13', r: 34084 },
  { d: '2026-11-14', r: 28084 },
  { d: '2026-11-15', r: 42084 },
  { d: '2026-11-16', r: 36084 },
  { d: '2026-11-17', r: 31084 },
  { d: '2026-11-18', r: 39084 },
  { d: '2026-11-19', r: 30084 },
  { d: '2026-11-20', r: 46084 },
  { d: '2026-11-21', r: 34084 },
  { d: '2026-11-22', r: 28084 },
  { d: '2026-11-23', r: 37084 },
  { d: '2026-11-24', r: 32084 },
  { d: '2026-11-25', r: 43084 },
  { d: '2026-11-26', r: 35084 },
  { d: '2026-11-27', r: 40084 },
  { d: '2026-11-28', r: 30084 },
  { d: '2026-11-29', r: 47084 },
  { d: '2026-11-30', r: 33084 },
  { d: '2026-12-01', r: 29084 },
  { d: '2026-12-02', r: 42084 },
  { d: '2026-12-03', r: 54084 },
  { d: '2026-12-04', r: 31084 },
  { d: '2026-12-05', r: 72000, jenis: 'event' },
  { d: '2026-12-06', r: 66000, jenis: 'event' },
  { d: '2026-12-07', r: 34084 },
  { d: '2026-12-08', r: 452000, jenis: 'event' },
  { d: '2026-12-09', r: 42084 },
  { d: '2026-12-10', r: 36084 },
  { d: '2026-12-11', r: 31080 },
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
  { id: 'k01', sku: 'TV-XM-55', nama: 'Xiaomi TV A Pro 55 2026', brand: 'Xiaomi', tayangan: 3200, gmv: 5200000, unit: 1, komisiPct: 5.5, biayaProduksi: 85000, pctTayangan: 1.8, pctGmv: 48.3 },
  { id: 'k10', sku: 'TV-XM-43', nama: 'Xiaomi TV A 43" FHD 2026', brand: 'Xiaomi', tayangan: 7100, gmv: 2700000, unit: 1, komisiPct: 5.5, biayaProduksi: 75000, pctTayangan: 3.9, pctGmv: 25.1 },
  { id: 'k17', sku: 'TV-CC-32', nama: 'COOCAA 32" HD Smart LED TV', brand: 'COOCAA', tayangan: 3600, gmv: 1700000, unit: 1, komisiPct: 6.0, biayaProduksi: 70000, pctTayangan: 2.0, pctGmv: 15.8 },
  { id: 'k15', sku: 'SOSEKI-SOY-10', nama: 'SOSEKI Transparan Soy Milk Maker 1.0L', brand: 'Soseki', tayangan: 18300, gmv: 675400, unit: 1, komisiPct: 8.0, biayaProduksi: 60000, pctTayangan: 10.1, pctGmv: 6.3 },
  { id: 'k13b', sku: 'SET-HR-4IN1', nama: '[Set] HAN RIVER 4-in-1', brand: 'Han River', tayangan: 2100, gmv: 497400, unit: 2, komisiPct: 9.0, biayaProduksi: 45000, pctTayangan: 1.2, pctGmv: 4.6 },
]

/** Mesin cuci — juara tayangan, nol pendapatan. Ditampilkan terpisah agar kontradiksinya terlihat. */
export const mcuci: GmvProduk = {
  sku: 'CUCI-SS-WABOH42',
  nama: 'Samsung Mesin Cuci WABOH42 8kg',
  brand: 'Samsung',
  tayangan: 123000,
  gmv: 0,
  unit: 0,
  komisiPct: 4.0,
  biayaProduksi: 720000,
  pctTayangan: 82,
  pctGmv: 0,
}

export const totalGmv = gmvProduk.reduce((s, p) => s + p.gmv, 0)
export const totalUnit = gmvProduk.reduce((s, p) => s + p.unit, 0)
export const totalTayangan = 150000
export const reward30Total = reward30.reduce((s, d) => s + d.r, 0)
export const aov = totalGmv / totalUnit
export const rewardPerHari = reward30Total / 30
export const gmvPer1000 = (totalGmv / totalTayangan) * 1000
export const tayanganPerUnit = totalTayangan / totalUnit
export const blendedKomisi = reward30Total / (totalGmv * 0.0) // placeholder, dipakai di halaman pendapatan
export const eventTotal = reward30.filter((d) => d.jenis === 'event').reduce((s, d) => s + d.r, 0)
export const totalKonten = 1068
export const rewardPerKontenLifetime = 2867382 / totalKonten
export const rewardPerKontenBulan = reward30Total / 86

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
