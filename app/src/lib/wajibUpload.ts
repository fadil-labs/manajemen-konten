import { peluangBerskor2, tier, penjualanUntukTarget } from '../data/risetPasar'
import { promptUntuk, skuKeId } from '../data/prompts'
import { peluangKeSku } from '../data/alurProduk'
import type { SlotJadwal } from './jadwal'

/**
 * WAJIB UPLOAD — menghubungkan jadwal slot ke produk nyata.
 *
 * Masalah yang dijawab: jadwal sebelumnya hanya bilang "slot 11.00 belum terisi".
 * Itu tidak bisa dieksekusi — tidak ada jawaban atas "upload produk apa?".
 *
 * Aturan penugasan (deterministik, bukan acak):
 *   1. Produk tier inti didahulukan, lalu skor tertinggi.
 *   2. Produk yang punya prompt diutamakan (bisa langsung direkam).
 *   3. Satu produk tidak dipakai dua kali dalam satu hari — supaya akun tidak
 *      mengunggah produk yang sama berulang di hari yang sama (penyebab
 *      tayangan tinggi tanpa konversi).
 *   4. Kalau produk bertier sudah habis, sisanya diisi tier pelengkap.
 *   5. Kalau tetap kurang, slot dibiarkan kosong dengan saran "rekam ulang
 *      pemenang" — bukan dipaksa pakai produk acak.
 */

export interface TugasSlot {
  slot: SlotJadwal
  /** produk yang harus diunggah di slot ini */
  produk?: {
    kunci: string
    nama: string
    tier: ReturnType<typeof tier>
    skor: number
    sku: string
    idKandidat: string
    promptIds: string[]
    /** potensi komisi per penjualan (Rp) — dipakai untuk memilih produk */
    komisiNominal: number
    penjualanUntuk1jt: number
  }
  /** sudah ada konten tayang di slot ini? */
  selesai: boolean
  /** alasan pemilihan produk — supaya keputusan bisa dibantah */
  alasan: string
  /** perintah singkat yang harus dikerjakan */
  aksi: string
}

const bobot = { inti: 0, pendukung: 1, pelengkap: 2 }

/** daftar produk yang layak dijadwalkan, sudah diurutkan prioritas */
export function produkLayakJadwal(sudahTayang: Set<string> = new Set()) {
  return peluangBerskor2
    .map((p) => {
      const t = tier(p)
      const sku = peluangKeSku[p.id] ?? ''
      const prompts = sku ? promptUntuk(sku) : []
      const idKandidat = sku ? (skuKeId[sku] ?? '') : ''
      return {
        kunci: p.id,
        nama: p.nama,
        tier: t,
        skor: p.skor,
        sku,
        idKandidat,
        promptIds: prompts.map((x) => x.id),
        komisiNominal: p.komisiNominal,
        penjualanUntuk1jt: penjualanUntukTarget(p),
      }
    })
    .filter((p) => p.sku && p.promptIds.length > 0 && !sudahTayang.has(p.kunci))
    .sort((a, b) => bobot[a.tier] - bobot[b.tier] || b.skor - a.skor)
}

/**
 * Tentukan produk untuk setiap slot yang belum/tidak terpenuhi.
 * Slot yang sudah terpenuhi tetap ditampilkan sebagai "selesai".
 */
export function susunTugas(slots: SlotJadwal[], sudahTayang: Set<string> = new Set()): TugasSlot[] {
  const layak = produkLayakJadwal(sudahTayang)
  // pakai per tanggal: satu produk sekali sehari
  const dipakaiPerTanggal = new Map<string, Set<string>>()

  const tugas: TugasSlot[] = []
  for (const s of slots) {
    const dipakai = dipakaiPerTanggal.get(s.tanggal) ?? new Set<string>()

    if (s.status === 'terpenuhi') {
      tugas.push({
        slot: s,
        selesai: true,
        alasan: 'Slot sudah ditutup oleh konten di arsip',
        aksi: 'Tidak perlu apa-apa',
      })
      continue
    }

    // pilih produk berikutnya yang belum dipakai hari itu
    const pilihan = layak.find((p) => !dipakai.has(p.kunci))
    if (pilihan) {
      dipakai.add(pilihan.kunci)
      dipakaiPerTanggal.set(s.tanggal, dipakai)

      const alasan =
        pilihan.tier === 'inti'
          ? `Tier inti · skor ${pilihan.skor} · ${pilihan.promptIds.length} prompt siap`
          : pilihan.tier === 'pendukung'
            ? `Tier pendukung · skor ${pilihan.skor} · uji konversi`
            : `Tier pelengkap · pengisi keranjang (komisi kecil)`

      tugas.push({
        slot: s,
        produk: pilihan,
        selesai: false,
        alasan,
        aksi:
          s.status === 'terlambat'
            ? 'Sudah lewat — rekam susulan atau lompat ke slot berikutnya'
            : s.status === 'sekarang'
              ? 'Waktunya sekarang — rekam & unggah'
              : 'Siapkan bahan sekarang, unggah di jam slot',
      })
    } else {
      tugas.push({
        slot: s,
        selesai: false,
        alasan: 'Semua produk berprompt sudah dipakai hari ini',
        aksi: 'Rekam ulang konten dengan penjualan tertinggi, atau istirahatkan slot',
      })
    }
  }
  return tugas
}

/** ringkasan per hari untuk header jadwal */
export function ringkasTugas(tugas: TugasSlot[]) {
  const wajib = tugas.filter((t) => !!t.produk)
  const selesai = tugas.filter((t) => t.selesai).length
  const inti = wajib.filter((t) => t.produk?.tier === 'inti').length
  const potensiKomisi = wajib.reduce((a, t) => a + (t.produk?.komisiNominal ?? 0), 0)
  return {
    total: tugas.length,
    selesai,
    wajib: wajib.length,
    inti,
    potensiKomisi,
    pct: tugas.length ? Math.round((selesai / tugas.length) * 100) : 0,
  }
}
