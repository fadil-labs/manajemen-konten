/**
 * Jadwal upload yang MENUTUP SENDIRI saat konten tayang.
 *
 * Dasar aturan (dari sheet `jadwal upload` + docs/01):
 *  - target 30 VT/hari, realisasi tercatat maksimum 12/hari,
 *  - 12 akun, 29 SKU,
 *  - slot jam 00.30–04.45 hampir tanpa audiens belanja → sengaja tidak dipakai,
 *  - jam yang terbukti dari lampiran statistik: 11.00–13.00 dan 19.00–21.00.
 *
 * Cara kerja: setiap slot punya `menit` target. Konten dianggap MEMENUHI slot
 * bila ada konten yang tayang di tanggal sama dan jamnya masih di dalam jendela
 * toleransi (±70 menit). Pencocokan tidak butuh centang manual: begitu konten
 * masuk arsip dengan waktu tayang, slot langsung berubah jadi terpenuhi.
 */

export type StatusSlot = 'terpenuhi' | 'terlambat' | 'sekarang' | 'menunggu'

export interface SlotJadwal {
  id: string
  tanggal: string
  jam: string
  menit: number
  jenis: 'utama' | 'cadangan'
  label: string
  status: StatusSlot
  konten?: { judul: string; akun: string }
  sisaMenit?: number
}

export interface KontenTayang {
  judul: string
  akun: string
  tayangPada: string // ISO "2026-12-12T11:05"
}

/** slot per hari — 3 utama + 1 cadangan, di luar jam mati */
export const SLOT_HARIAN = [
  { jam: '11.00', menit: 11 * 60, jenis: 'utama' as const, label: 'Puncak siang · audiens belanja' },
  { jam: '13.00', menit: 13 * 60, jenis: 'utama' as const, label: 'Selepas makan siang' },
  { jam: '19.30', menit: 19 * 60 + 30, jenis: 'utama' as const, label: 'Prime time malam' },
  { jam: '21.00', menit: 21 * 60, jenis: 'cadangan' as const, label: 'Cadangan bila siang terlewat' },
]

export const TOLERANSI_MENIT = 70

/** target harian realistis: 4 slot, jauh di bawah "30 VT/hari" yang tidak pernah tercapai */
export const TARGET_HARIAN = SLOT_HARIAN.length

function keMenit(iso: string): number {
  const d = new Date(iso)
  return d.getHours() * 60 + d.getMinutes()
}

function tanggalDari(iso: string): string {
  return iso.slice(0, 10)
}

/**
 * Bangun jadwal untuk rentang tanggal (default: 7 hari ke depan + 3 hari ke belakang).
 * `sekarang` dipakai agar status "sekarang"/"terlambat" konsisten saat diuji.
 */
export function buatJadwal(
  konten: KontenTayang[],
  opsi: { dari: string; sampai: string; sekarang: Date; hanyaHariIni?: boolean },
): SlotJadwal[] {
  const hasil: SlotJadwal[] = []
  const pakai = new Set<KontenTayang>()

  const tanggalList: string[] = []
  const mulai = new Date(opsi.dari + 'T00:00:00')
  const akhir = new Date(opsi.sampai + 'T00:00:00')
  for (let d = new Date(mulai); d <= akhir; d.setDate(d.getDate() + 1)) {
    tanggalList.push(tanggalLokal(d))
  }

  const sekarangTgl = tanggalLokal(opsi.sekarang)
  const sekarangMenit = opsi.sekarang.getHours() * 60 + opsi.sekarang.getMinutes()

  for (const tgl of tanggalList) {
    const diHari = konten.filter((k) => tanggalDari(k.tayangPada) === tgl)

    // Pasangkan konten ke slot TERDEKAT lebih dulu, baru periksa status.
    // Versi lama memindai slot berurutan tanpa melihat jarak, sehingga konten
    // pukul 12.00 "menutup" slot 11.00 (jarak 60 menit) alih-alih 13.00
    // (jarak 60 menit, slot yang lebih masuk akal). Dengan urutan jarak,
    // satu konten hanya dipakai sekali dan slot terbaik yang menang.
    const pasangan = new Map<string, KontenTayang>()
    const dipakai = new Set<KontenTayang>()
    const calon = diHari
      .filter((k) => !pakai.has(k))
      .flatMap((k) =>
        SLOT_HARIAN.map((s) => ({ k, s, jarak: Math.abs(keMenit(k.tayangPada) - s.menit) })).filter(
          (x) => x.jarak <= TOLERANSI_MENIT,
        ),
      )
      .sort((a, b) => a.jarak - b.jarak || b.k.tayangPada.localeCompare(a.k.tayangPada))
    for (const c of calon) {
      if (dipakai.has(c.k) || pasangan.has(c.s.jam)) continue
      dipakai.add(c.k)
      pasangan.set(c.s.jam, c.k)
    }
    for (const k of dipakai) pakai.add(k)

    for (const s of SLOT_HARIAN) {
      const cocok = pasangan.get(s.jam)

      let status: StatusSlot
      let sisaMenit: number | undefined
      if (cocok) {
        status = 'terpenuhi'
      } else if (tgl < sekarangTgl) {
        status = 'terlambat'
      } else if (tgl === sekarangTgl) {
        if (sekarangMenit > s.menit + TOLERANSI_MENIT) status = 'terlambat'
        else if (sekarangMenit >= s.menit - TOLERANSI_MENIT) {
          status = 'sekarang'
          sisaMenit = s.menit + TOLERANSI_MENIT - sekarangMenit
        } else {
          status = 'menunggu'
          sisaMenit = s.menit - sekarangMenit
        }
      } else {
        status = 'menunggu'
      }

      hasil.push({
        id: `${tgl}-${s.jam}`,
        tanggal: tgl,
        jam: s.jam,
        menit: s.menit,
        jenis: s.jenis,
        label: s.label,
        status,
        konten: cocok ? { judul: cocok.judul, akun: cocok.akun } : undefined,
        sisaMenit,
      })
    }
  }
  return hasil
}

export function ringkasJadwal(slots: SlotJadwal[]) {
  const total = slots.length
  const terpenuhi = slots.filter((s) => s.status === 'terpenuhi').length
  const terlambat = slots.filter((s) => s.status === 'terlambat').length
  const sekarang = slots.filter((s) => s.status === 'sekarang').length
  const menunggu = slots.filter((s) => s.status === 'menunggu').length
  return {
    total,
    terpenuhi,
    terlambat,
    sekarang,
    menunggu,
    pct: total ? Math.round((terpenuhi / total) * 100) : 0,
  }
}

/** slot berikutnya yang harus diisi — dipakai untuk kartu "kerjakan sekarang" */
export function slotBerikutnya(slots: SlotJadwal[]): SlotJadwal | undefined {
  return (
    slots.find((s) => s.status === 'sekarang') ??
    slots.find((s) => s.status === 'menunggu') ??
    slots.find((s) => s.status === 'terlambat')
  )
}

export const tanggalLokal = (d = new Date()) => {
  const off = d.getTimezoneOffset()
  return new Date(d.getTime() - off * 60000).toISOString().slice(0, 10)
}

export const geserTanggal = (tgl: string, hari: number) => {
  const d = new Date(tgl + 'T00:00:00')
  d.setDate(d.getDate() + hari)
  return tanggalLokal(d)
}
