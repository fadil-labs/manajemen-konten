import { peluangBerskor2, tier } from './risetPasar'
import type { Tier } from './risetPasar'

/**
 * Rencana eksekusi 4 minggu (15 Des 2026 – 11 Jan 2027), disusun dari data
 * yang SUDAH ada di app, bukan dari target karangan:
 *
 *  - slot: 4 slot/hari (11.00 · 13.00 · 19.30 · 21.00) dari lib/jadwal.ts
 *  - 12 akun aktif, 29 SKU di dashboard, 33 prompt setelah riset
 *  - realisasi tercatat maksimum 12 konten/hari → kapasitas nyata lebih kecil
 *    dari 4 slot × 12 akun
 *
 * Aturan alokasi mingguan (yang bisa Anda ubah di satu tempat):
 *  - 40% slot ke produk tier "inti"   → kejar komisi nominal
 *  - 35% slot ke tier "pendukung"     → uji 2–3 konten per produk
 *  - 25% slot ke tier "pelengkap"     → tarik audiens, isi keranjang
 */

export const MULAI_RENCANA = '2026-12-15'
export const AHIR_RENCANA = '2027-01-11'

export interface MingguRencana {
  pekan: number
  label: string
  tanggal: string
  fokus: string
  target: string
  indikator: string
  produk: string[]
  catatan: string
  warna: 'brand' | 'brand-2' | 'amber' | 'info'
}

export const minggu: MingguRencana[] = [
  {
    pekan: 1,
    label: 'Pekan 1 · Panen aset yang sudah ada',
    tanggal: '15–21 Des 2026',
    fokus:
      'Sofa DOOMIS, lemari besi Pandora, rak piring NAIBA. Tiga produk ini sudah punya tarif riil dan (dua di antaranya) sudah punya prompt. Tidak ada produk baru yang dibeli.',
    target: '9 konten (p22–p25, p30) + 4 konten ulang dari arsip = 13 unggahan',
    indikator: 'Sofa & lemari masing-masing ≥1 penjualan; CTR keranjang ≥1,5%',
    produk: ['r03', 'r01', 'r06'],
    catatan:
      'Ini pekan dengan biaya produksi paling rendah: semua bahan sudah ada. Kalau tidak ada penjualan sama sekali di sini, masalahnya di penawaran (harga/komisi), bukan di produk.',
    warna: 'brand',
  },
  {
    pekan: 2,
    label: 'Pekan 2 · Uji kasur & kursi',
    tanggal: '22–28 Des 2026',
    fokus:
      'Dua produk tier inti/pendukung dengan prompt baru: Inoac D23 180×200 (uji tekan + hitung per malam) dan kursi VeloMax (uji duduk 8 jam). Ditambah penjepit seprai sebagai pelengkap keranjang.',
    target: '10 konten (p26–p29, p33) + 3 ulangan konten kasur lama',
    indikator: 'Waktu tonton rata-rata ≥8 dtk untuk konten 15 dtk; ≥1 penjualan kasur',
    produk: ['r02', 'r05', 'r10'],
    catatan:
      'Kasur = kategori terkuat Anda. Kalau pekan 2 gagal, jangan pindah kategori — ganti angle kontennya (lihat p26 vs p27: satu membandingkan, satu menyaring).',
    warna: 'brand-2',
  },
  {
    pekan: 3,
    label: 'Pekan 3 · Buka dapur & kamar mandi',
    tanggal: '29 Des 2026 – 4 Jan 2027',
    fokus:
      'Sink FOGFIT (tiket besar, butuh kejujuran biaya tukang), dehumidifier untuk kamar lembap, dan lemari plastik susun untuk audiens kos. Mulai uji tayangan berbayar kecil kalau pekan 1–2 menghasilkan.',
    target: '10 konten (p31, p32, p34, p35) + 2 ulangan pemenang pekan 1',
    indikator: 'Biaya per penjualan ≤ Rp250.000 (kalau pakai iklan); rasio simpan ≥2%',
    produk: ['r17', 'r14', 'r16'],
    catatan:
      'Sink adalah satu-satunya produk yang memasang butuh tukang. Sampaikan biaya pemasangan di video — ini menurunkan retur dan komplain.',
    warna: 'info',
  },
  {
    pekan: 4,
    label: 'Pekan 4 · Tutup & putuskan',
    tanggal: '5–11 Jan 2027',
    fokus:
      'Konsolidasi: ulangi 3 konten dengan penjualan tertinggi (bukan tayangan tertinggi), matikan produk tier "pelengkap" yang tidak menghasilkan klik, dan putuskan 3 produk untuk siklus 30 hari berikutnya.',
    target: '12 konten, 70% ulangan pemenang + 30% uji 2 produk baru',
    indikator: 'Komisi bersih 4 pekan ≥ Rp1.000.000; minimal 2 produk terbukti',
    produk: ['r01', 'r02', 'r03'],
    catatan:
      'Aturan berhenti: produk dengan <10 klik keranjang dalam 4 konten dihentikan, tanpa diskusi. Slotnya dialihkan ke produk yang sudah terbukti.',
    warna: 'amber',
  },
]

/** alokasi slot per tier — dipakai halaman Rencana untuk menghitung jatah */
export const alokasiSlot = [
  { tier: 'inti' as Tier, porsi: 0.4, alasan: 'komisi nominal terbesar — menutup biaya produksi' },
  { tier: 'pendukung' as Tier, porsi: 0.35, alasan: 'butuh 2–3 konten untuk membuktikan konversi' },
  { tier: 'pelengkap' as Tier, porsi: 0.25, alasan: 'menarik audiens baru & mengisi keranjang video lain' },
]

export interface ProdukRencana {
  id: string
  nama: string
  kategori: string
  tier: Tier
  skor: number
  komisiNominal: number
  slotMingguan: number
  promptId: string[]
  aksi: string
}

const promptPerPeluang: Record<string, string[]> = {
  r01: ['p22', 'p23'],
  r02: ['p26', 'p27'],
  r03: ['p24', 'p25'],
  r04: ['p07'],
  r05: ['p28', 'p29'],
  r06: ['p30'],
  r07: ['p37'],
  r08: ['p33'],
  r09: [],
  r10: [],
  r11: ['p31'],
  r12: [],
  r13: [],
  r14: ['p35'],
  r15: ['p36'],
  r16: ['p32'],
  r17: ['p34'],
  r18: [],
}

/** total slot per minggu = 4 slot × 7 hari, dikurangi 20% hari libur/realisasi */
export const SLOT_MINGGUAN = Math.round(4 * 7 * 0.8) // 22

/** pembagian slot per produk mengikuti tier & skor, dibulatkan ke atas */
export function produkRencana(): ProdukRencana[] {
  const bobot = peluangBerskor2.map((p) => {
    const t = tier(p)
    const w = t === 'inti' ? 3 : t === 'pendukung' ? 2 : 1
    return { p, t, w }
  })
  const total = bobot.reduce((a, b) => a + b.w, 0)

  return bobot
    .map(({ p, t, w }) => {
      const slot = Math.max(1, Math.round((w / total) * SLOT_MINGGUAN))
      const aksi =
        t === 'inti'
          ? 'Konten utama mingguan + 1 ulangan pemenang tiap pekan'
          : t === 'pendukung'
            ? 'Uji 2 konten, hentikan kalau <10 klik dalam 14 hari'
            : 'Jadikan pelengkap keranjang di video produk inti, bukan konten sendiri'
      return {
        id: p.id,
        nama: p.nama,
        kategori: p.kategori,
        tier: t,
        skor: p.skor,
        komisiNominal: p.komisiNominal,
        slotMingguan: slot,
        promptId: promptPerPeluang[p.id] ?? [],
        aksi,
      }
    })
    .sort((a, b) => b.skor - a.skor)
}

/** produk yang TIDAK diprioritaskan, beserta alasannya — sengaja ditampilkan */
export const ditunda = [
  {
    nama: 'Meja Makan Rotan / Set 4 Kursi',
    alasan: 'Komisi Rp17.000 < estimasi biaya produksi Rp45.000. Hanya masuk keranjang video lain.',
  },
  {
    nama: 'Penjepit Seprai / Rak Dapur Adjustable / Organizer Bawah Wastafel',
    alasan: 'Komisi Rp2.000–18.000 per unit. Fungsinya menarik audiens, bukan membayar produksi.',
  },
  {
    nama: 'Karpet Kamar Estetik',
    alasan: 'Belum ada tarif riil di akun dan retur warna tinggi. Tunda sampai ada 3 seller dengan ulasan foto.',
  },
  {
    nama: 'TV 55" sebagai konten utama',
    alasan: 'Nominal besar tapi 5,5% dari Rp5,2 jt → butuh 1 penjualan per 18–30 video. Tetap jual, tapi lewat bundling, bukan konten sendiri.',
  },
]

/** pemeriksaan realistis: apakah target Rp1 jt/bulan tercapai dengan kapasitas 4 slot/hari? */
export function cekRealistis(komisiRataPerPenjualan: number, konversiKlilKeBeli = 0.03, klikPerKonten = 60) {
  const penjualanPerKonten = klikPerKonten * konversiKlilKeBeli
  const kontenPerBulan = 4 * 26
  const perKonten = penjualanPerKonten * komisiRataPerPenjualan
  return {
    penjualanPerKonten: Number(penjualanPerKonten.toFixed(2)),
    kontenPerBulan,
    komisiPerBulan: Math.round(perKonten * kontenPerBulan),
    targetRp1jtTercapai: perKonten * kontenPerBulan >= 1_000_000,
  }
}
