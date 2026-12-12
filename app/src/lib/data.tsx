import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import {
  aliran as aliranSeed,
  gmvProduk as gmvSeed,
  mcuci,
  reward30 as rewardSeed,
  type Aliran,
  type GmvProduk,
  type RewardHarian,
} from '../data/seed'
import { dbAktif, pesanError } from './db'
import {
  muatAliran,
  muatAlurProduk,
  muatGmv,
  muatKonten,
  muatReward,
  type AlurRow,
  type KontenRow,
  type SumberData,
} from './repo'

export type StatusDb = 'lokal' | 'memuat' | 'siap' | 'gagal'

interface DataKonteks {
  reward: RewardHarian[]
  gmv: GmvProduk[]
  aliran: Aliran[]
  konten: KontenRow[]
  status: StatusDb
  sumber: SumberData
  pesan?: string
  terhubung: boolean
  muatUlang: () => Promise<void>
}

const Ctx = createContext<DataKonteks>({
  reward: rewardSeed,
  gmv: gmvSeed,
  aliran: aliranSeed,
  konten: [],
  status: 'lokal',
  sumber: 'lokal',
  terhubung: false,
  muatUlang: async () => {},
})

export function DataProvider({ children }: { children: ReactNode }) {
  const terpasang = dbAktif()
  const [reward, setReward] = useState<RewardHarian[]>(rewardSeed)
  const [gmv, setGmv] = useState<GmvProduk[]>(gmvSeed)
  const [aliran, setAliran] = useState<Aliran[]>(aliranSeed)
  const [konten, setKonten] = useState<KontenRow[]>([])
  const [status, setStatus] = useState<StatusDb>(terpasang ? 'memuat' : 'lokal')
  const [sumber, setSumber] = useState<SumberData>('lokal')
  const [pesan, setPesan] = useState<string | undefined>()

  const muatUlang = useCallback(async () => {
    if (!dbAktif()) {
      setStatus('lokal')
      return
    }
    setStatus('memuat')
    const gagal: string[] = []
    let dariDb = false

    try {
      const r = await muatReward()
      if (r.pesan) gagal.push(r.pesan)
      if (r.sumber === 'supabase') {
        setReward(r.data)
        dariDb = true
      }
    } catch (e) {
      gagal.push(pesanError(e))
    }
    try {
      const g = await muatGmv()
      if (g.sumber === 'supabase') {
        setGmv(g.data)
        dariDb = true
      }
    } catch (e) {
      gagal.push(pesanError(e))
    }
    try {
      const a = await muatAliran()
      if (a.sumber === 'supabase') {
        setAliran(a.data)
        dariDb = true
      }
    } catch (e) {
      gagal.push(pesanError(e))
    }
    try {
      const k = await muatKonten()
      if (k.data.length) setKonten(k.data)
    } catch {
      /* arsip konten boleh kosong; halaman punya fallback lokal */
    }

    setSumber(dariDb ? 'supabase' : 'lokal')
    setStatus(dariDb ? 'siap' : 'gagal')
    if (import.meta.env.DEV) {
      console.info('[KontenOps] status DB:', dariDb ? 'siap' : 'gagal', gagal.length ? gagal : '')
    }
    setPesan(gagal.length ? [...new Set(gagal)].join(' · ') : undefined)
  }, [])

  useEffect(() => {
    void muatUlang()
  }, [muatUlang])

  const nilai = useMemo<DataKonteks>(
    () => ({ reward, gmv, aliran, konten, status, sumber, pesan, terhubung: terpasang, muatUlang }),
    [reward, gmv, aliran, konten, status, sumber, pesan, terpasang, muatUlang],
  )

  return <Ctx.Provider value={nilai}>{children}</Ctx.Provider>
}

export function useData() {
  return useContext(Ctx)
}

/** total & turunan — satu tempat agar semua halaman konsisten */
export function turunan(reward: RewardHarian[], gmv: GmvProduk[]) {
  const totalReward = reward.reduce((s, d) => s + d.r, 0)
  const totalGmv = gmv.reduce((s, p) => s + p.gmv, 0)
  const totalUnit = gmv.reduce((s, p) => s + p.unit, 0)
  const totalTayangan = 150000
  const nonEvent = reward.filter((d) => d.jenis !== 'event')
  const event = reward.filter((d) => d.jenis === 'event')
  const hariIni = reward.length
  return {
    totalReward,
    totalGmv,
    totalUnit,
    totalTayangan,
    aov: totalUnit ? totalGmv / totalUnit : 0,
    rataHarian: hariIni ? totalReward / hariIni : 0,
    rataNonEvent: nonEvent.length ? nonEvent.reduce((s, d) => s + d.r, 0) / nonEvent.length : 0,
    eventTotal: event.reduce((s, d) => s + d.r, 0),
    eventHari: event.length,
    puncak: reward.reduce((m, d) => Math.max(m, d.r), 0),
    tujuhHari: reward.slice(-7).reduce((s, d) => s + d.r, 0),
    hariIni,
    mcuci,
    gmvPer1000: (totalGmv / totalTayangan) * 1000,
    tayanganPerUnit: totalUnit ? totalTayangan / totalUnit : 0,
  }
}

/**
 * Alur produk (link affiliate + tarif verifikasi).
 *
 * Dipisah dari DataProvider utama karena tabelnya boleh belum ada (migrasi
 * belum dijalankan) — aplikasi harus tetap jalan dengan data turunan saja.
 */
export function useAlur() {
  const [baris, setBaris] = useState<AlurRow[]>([])
  const [memuat, setMemuat] = useState(true)
  const [galat, setGalat] = useState<string | null>(null)

  const muat = useCallback(async () => {
    if (!dbAktif()) {
      setMemuat(false)
      return
    }
    setMemuat(true)
    try {
      const d = await muatAlurProduk()
      setBaris(d)
      setGalat(null)
    } catch (e) {
      setGalat(pesanError(e))
    } finally {
      setMemuat(false)
    }
  }, [])

  useEffect(() => {
    void muat()
  }, [muat])

  return { baris, memuat, galat, muatUlang: muat }
}
