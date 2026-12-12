export type Pesaing = 'sedikit' | 'sedang' | 'banyak'
export type Iklan = 'rendah' | 'sedang' | 'tinggi'

export interface Kandidat {
  id: string
  kategori: string
  nama: string
  harga: number
  komisiPct: number
  pesaing: Pesaing
  iklan: Iklan
  catatan: string
  /** sudah pernah menghasilkan untuk akun ini */
  terbukti?: boolean
}

/**
 * Kandidat produk hasil riset, disusun dari:
 *  - produk yang SUDAH terbukti menghasilkan di akun Anda (lampiran GMV)
 *  - kategori yang Anda sudah punya kontennya (planner 2026: TV, kasur, kursi, dapur, lemari)
 * Kriteria: komisi ≥5% dan harga > Rp 700.000.
 * Angka komisi adalah benchmark kategori (Elektronik 3–8%, Home & Living 8–15%) — WAJIB dicek ulang di app.
 */
export const kandidat: Kandidat[] = [
  { id: 'k01', kategori: 'TV & Audio', nama: 'Xiaomi TV A Pro 55 2026', harga: 5200000, komisiPct: 5.5, pesaing: 'sedikit', iklan: 'sedang', terbukti: true, catatan: 'Sudah menghasilkan Rp 5,2 jt (48% GMV). Komisi rendah tapi nominal besar.' },
  { id: 'k02', kategori: 'Penyimpanan', nama: 'Lemari Besi Pandora 2 Pintu 120cm', harga: 3150000, komisiPct: 10, pesaing: 'sedikit', iklan: 'sedang', catatan: 'Tiket besar + komisi dobel digit. Pesaing konten masih tipis.' },
  { id: 'k03', kategori: 'Olahraga', nama: 'Bodimax Treadmill Running Machine', harga: 3850000, komisiPct: 8, pesaing: 'sedikit', iklan: 'sedang', catatan: 'Barang besar, jarang dibuat konten karena susah dipindah — justru itu peluangnya.' },
  { id: 'k04', kategori: 'Kasur', nama: 'Avenco Spring Bed Bonnell 160x200', harga: 2650000, komisiPct: 12, pesaing: 'sedikit', iklan: 'sedang', catatan: 'Komisi tertinggi di daftar. Kategori yang sudah Anda kuasai.' },
  { id: 'k05', kategori: 'Smart Home', nama: 'PALOMA Smart Lock DLP 6202 Face ID', harga: 2450000, komisiPct: 10, pesaing: 'sedikit', iklan: 'tinggi', catatan: 'Seller sedang gencar iklan, pesaing kreator sedikit. Konten demo = konversi tinggi.' },
  { id: 'k06', kategori: 'Dapur', nama: 'Stand Mixer Ecohome Platinum ESM999', harga: 1350000, komisiPct: 12, pesaing: 'sedikit', iklan: 'sedang', catatan: 'Alat dapur = konten demo paling mudah menahan tontonan.' },
  { id: 'k07', kategori: 'Kasur', nama: 'Mosswood Spring Bed S1 120x200', harga: 1850000, komisiPct: 12, pesaing: 'sedikit', iklan: 'rendah', catatan: 'Sudah ada di planner. Iklan seller masih rendah → ruang masuk.' },
  { id: 'k08', kategori: 'Dapur', nama: 'Kompor Tanam ADVANCE GD-8802A 9.0KW', harga: 1580000, komisiPct: 10, pesaing: 'sedikit', iklan: 'sedang', catatan: 'Konten "kompor tanam vs kompor biasa" belum banyak dibuat.' },
  { id: 'k09', kategori: 'Kursi', nama: 'GTGaming Meja Komputer 120cm', harga: 1050000, komisiPct: 12, pesaing: 'sedikit', iklan: 'sedang', catatan: 'Niche gaming punya audiens setia dan tontonan panjang.' },
  { id: 'k10', kategori: 'TV & Audio', nama: 'Xiaomi TV A 43" FHD 2026', harga: 2700000, komisiPct: 5.5, pesaing: 'sedang', iklan: 'sedang', terbukti: true, catatan: 'Sudah menghasilkan Rp 2,7 jt. Komisi rendah, andalkan nominal.' },
  { id: 'k11', kategori: 'Kursi', nama: 'VeloMax Kursi Gaming', harga: 1150000, komisiPct: 12, pesaing: 'sedang', iklan: 'sedang', catatan: 'Sudah ada di planner. Pesaing mulai ramai.' },
  { id: 'k12', kategori: 'Dapur', nama: 'Kitchen Sink FOGFIT Stainless Multi-fungsi', harga: 1250000, komisiPct: 10, pesaing: 'sedikit', iklan: 'rendah', catatan: 'Iklan rendah = seller belum agresif, tapi juga belum ada permintaan.' },
  { id: 'k13', kategori: 'Dapur', nama: 'Okayama Blender 2.5L + 800ML', harga: 749000, komisiPct: 12, pesaing: 'banyak', iklan: 'tinggi', catatan: 'Komisi bagus tapi pesaing paling padat. Butuh angle sangat beda.' },
  { id: 'k14', kategori: 'TV & Audio', nama: 'Samsung 32" HD TV iB501', harga: 1950000, komisiPct: 6, pesaing: 'banyak', iklan: 'sedang', terbukti: true, catatan: 'Evergreen 12K tayangan/30 hari, tapi komisi tipis & pesaing padat.' },
  { id: 'k15', kategori: 'Dapur', nama: 'SOSEKI Soy Milk Maker 1.0L', harga: 675400, komisiPct: 8, pesaing: 'sedikit', iklan: 'rendah', terbukti: true, catatan: 'GAGAL kriteria harga (di bawah Rp 700 rb). Margin negatif setelah biaya produksi.' },
  { id: 'k16', kategori: 'Kasur', nama: 'Kasur Busa Inoac D23 120x200', harga: 985000, komisiPct: 10, pesaing: 'banyak', iklan: 'sedang', terbukti: true, catatan: '848 suka (juara like) tapi komisi kecil & pesaing padat.' },
  { id: 'k17', kategori: 'TV & Audio', nama: 'COOCAA 32" HD Smart TV', harga: 1700000, komisiPct: 6, pesaing: 'sedang', iklan: 'rendah', terbukti: true, catatan: 'Sudah menghasilkan Rp 1,7 jt dengan iklan seller rendah.' },

  // --- ditambahkan 12 Des 2026 dari riset pasar (lihat data/risetPasar.ts).
  // Angka komisi = benchmark publik, bukan tarif akun. Cek ulang di app sebelum pakai.
  { id: 'k18', kategori: 'Ruang Tamu', nama: 'DOOMIS Sofa 3 Seater', harga: 1430000, komisiPct: 15.5, pesaing: 'sedikit', iklan: 'rendah', catatan: 'Tarif tertinggi di tarif riil akun (15,50%) tapi belum punya konten. Aset ada, konten nol.' },
  { id: 'k19', kategori: 'Kursi', nama: 'Kursi Kerja Ergonomis (VeloMax / sejenis)', harga: 870000, komisiPct: 8.55, pesaing: 'sedang', iklan: 'sedang', catatan: 'Masuk akal untuk bundle dengan meja GTGaming; pesaing mulai padat.' },
  { id: 'k20', kategori: 'Dapur', nama: 'Rak Piring NAIBA 5 Susun', harga: 598000, komisiPct: 8.67, pesaing: 'sedikit', iklan: 'rendah', catatan: 'Pembelian wajib rumah baru (FLPP >270rb unit). Konten hitung waktu paling kuat.' },
  { id: 'k21', kategori: 'Kebersihan', nama: 'Mesin Cuci Mini Portabel PANDAGOMA', harga: 308650, komisiPct: 15.37, pesaing: 'sedikit', iklan: 'rendah', catatan: 'Tarif tinggi tapi harga kecil → nominal Rp47rb. Perlu volume besar.' },
  { id: 'k22', kategori: 'Penyimpanan', nama: 'Lemari Plastik Susun 4 Tingkat', harga: 420000, komisiPct: 11, pesaing: 'banyak', iklan: 'sedang', catatan: 'Benchmark publik. Paling mudah direkam, tapi retur plastik tipis tinggi.' },
  { id: 'k23', kategori: 'Penyimpanan', nama: 'Rak Susun 4 Tingkat Beroda', harga: 120000, komisiPct: 15, pesaing: 'banyak', iklan: 'sedang', catatan: 'Benchmark. Komisi Rp18rb/unit → pelengkap keranjang, bukan konten utama.' },
  { id: 'k24', kategori: 'Kebersihan', nama: 'Vacuum Kasur UV Portabel', harga: 430000, komisiPct: 9, pesaing: 'sedang', iklan: 'rendah', catatan: 'Benchmark. Pasangan langsung konten kasur; hindari klaim medis.' },
  { id: 'k25', kategori: 'Dekorasi', nama: 'Lampu LED Sensor Gerak Kabinet', harga: 88000, komisiPct: 12, pesaing: 'banyak', iklan: 'rendah', catatan: 'Benchmark. Komisi Rp10rb/unit. Alat penarik audiens, bukan pendapatan.' },
]

const pesaingBobot: Record<Pesaing, number> = { sedikit: 1.0, sedang: 0.55, banyak: 0.25 }
const iklanBobot: Record<Iklan, number> = { rendah: 0.2, sedang: 0.6, tinggi: 1.0 }

const komisiMaks = Math.max(...kandidat.map((k) => (k.harga * k.komisiPct) / 100))
const hargaMaks = Math.max(...kandidat.map((k) => k.harga))

export interface SkorKandidat extends Kandidat {
  komisiRp: number
  margin: number
  skor: number
  lolosKriteria: boolean
  alasan: string[]
}

/** Skor 0–100: 44% nilai komisi, 22% sedikit pesaing, 24% seller beriklan, 10% harga. */
export function skorKandidat(k: Kandidat): SkorKandidat {
  const komisiRp = (k.harga * k.komisiPct) / 100
  const margin = komisiRp - k.harga * 0.02 - 45000
  const skor =
    100 *
    (0.44 * (komisiRp / komisiMaks) +
      0.22 * pesaingBobot[k.pesaing] +
      0.24 * iklanBobot[k.iklan] +
      0.1 * (k.harga / hargaMaks))
  const lolosKriteria = k.komisiPct >= 5 && k.harga > 700000
  const alasan: string[] = []
  alasan.push(`Komisi ${k.komisiPct}% × Rp ${k.harga.toLocaleString('id-ID')} = Rp ${Math.round(komisiRp).toLocaleString('id-ID')}`)
  alasan.push(`Pesaing kreator: ${k.pesaing}`)
  alasan.push(`Seller beriklan: ${k.iklan}`)
  if (!lolosKriteria) alasan.push('⚠ Tidak lolos kriteria (komisi ≥5% & harga > Rp 700 rb)')
  if (margin <= 0) alasan.push('⚠ Margin negatif setelah biaya produksi')
  return { ...k, komisiRp, margin, skor: Math.round(skor), lolosKriteria, alasan }
}

export const kandidatBerskor: SkorKandidat[] = kandidat
  .map(skorKandidat)
  .sort((a, b) => b.skor - a.skor)
