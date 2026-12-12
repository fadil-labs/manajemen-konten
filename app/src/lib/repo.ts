import { db } from '../lib/db'
import { headerTulis } from './tulis'
import {
  aliran as aliranSeed,
  gmvProduk as gmvSeed,
  mcuci as mcuciSeed,
  reward30 as rewardSeed,
  type Aliran,
  type GmvProduk,
  type JenisHari,
  type RewardHarian,
} from '../data/seed'

/**
 * Repositori data KontenOps.
 *
 * Aturan main:
 *  - Semua angka awal = seed (data lampiran yang sudah Anda verifikasi).
 *  - Bila Supabase terpasang & bisa dihubungi, angka seed DIGANTI data database.
 *  - Bila database kosong untuk sebuah tanggal, seed tetap dipakai (jangan
 *    menampilkan 0 palsu hanya karena integrasi belum lengkap).
 *  - Bila offline / env kosong, aplikasi tetap jalan penuh dengan seed.
 */

export type SumberData = 'supabase' | 'lokal'
export type StatusDb = 'belum' | 'menghubungkan' | 'siap' | 'gagal'

const PESAN_KOSONG = 'Database belum berisi data — memakai data contoh dari lampiran.'

/** klien dengan header tulis; dipakai semua operasi INSERT/UPDATE */
async function klienTulis() {
  const c = db()
  if (!c) throw new Error('Database belum terhubung')
  const h = await headerTulis()
  return { c, opsi: h ? { headers: h } : undefined }
}

// ------------------------------------------------------------------ reward
export async function muatReward(): Promise<{ data: RewardHarian[]; sumber: SumberData; pesan?: string }> {
  const c = db()
  if (!c) return { data: rewardSeed, sumber: 'lokal' }
  const { data, error } = await c
    .from('reward_harian')
    .select('tanggal,reward,jenis_hari,input_mode')
    .order('tanggal', { ascending: true })
    .limit(400)
  if (error) throw error
  if (!data?.length) return { data: rewardSeed, sumber: 'lokal', pesan: PESAN_KOSONG }
  const rows: RewardHarian[] = data.map((r) => ({
    d: r.tanggal as string,
    r: Number(r.reward),
    jenis: (r.jenis_hari as JenisHari) ?? 'biasa',
    mode: (r.input_mode as RewardHarian['mode']) ?? 'manual',
  }))
  return { data: rows, sumber: 'supabase' }
}

export async function simpanReward(rows: { tanggal: string; reward: number; jenis: JenisHari }[]) {
  const { c, opsi } = await klienTulis()
  const { error } = await c.from('reward_harian').upsert(
    rows.map((r) => ({
      tanggal: r.tanggal,
      reward: r.reward,
      jenis_hari: r.jenis,
      input_mode: 'tempel',
    })),
    { onConflict: 'tanggal', ...opsi } as never,
  )
  if (error) throw error
  return rows.length
}

// --------------------------------------------------------------------- GMV
export async function muatGmv(tanggal?: string): Promise<{ data: GmvProduk[]; sumber: SumberData; pesan?: string }> {
  const c = db()
  if (!c) return { data: gmvSeed, sumber: 'lokal' }
  let q = c
    .from('gmv_harian')
    .select('tanggal,produk_id,nama_mentah,gmv,unit,produk(id,sku,nama,brand,tayangan_30h,komisi_pct,biaya_produksi)')
    .order('tanggal', { ascending: false })
    .limit(200)
  if (tanggal) q = q.eq('tanggal', tanggal)
  const { data, error } = await q
  if (error) throw error
  if (!data?.length) return { data: gmvSeed, sumber: 'lokal', pesan: PESAN_KOSONG }

  // ambil hanya tanggal terbaru yang punya baris
  const terbaru = (data[0] as { tanggal: string }).tanggal
  const hari = data.filter((r) => (r as { tanggal: string }).tanggal === terbaru)
  const totalGmv = hari.reduce((s, r) => s + Number(r.gmv), 0)
  const totalTay = hari.reduce((s, r) => {
    const p = r.produk as unknown as { tayangan_30h?: number } | null
    return s + Number(p?.tayangan_30h ?? 0)
  }, 0)

  const rows: GmvProduk[] = hari.map((r) => {
    const p = r.produk as unknown as {
      sku?: string
      nama?: string
      brand?: string
      tayangan_30h?: number
      komisi_pct?: number
      biaya_produksi?: number
    } | null
    const gmv = Number(r.gmv)
    const tay = Number(p?.tayangan_30h ?? 0)
    return {
      id: (r.produk_id as string) ?? undefined,
      sku: p?.sku ?? 'TANPA-SKU',
      nama: p?.nama ?? (r.nama_mentah as string) ?? 'Tanpa nama',
      brand: p?.brand ?? '—',
      tayangan: tay,
      gmv,
      unit: Number(r.unit),
      komisiPct: Number(p?.komisi_pct ?? 0),
      biayaProduksi: Number(p?.biaya_produksi ?? 0),
      pctTayangan: totalTay > 0 ? (tay / totalTay) * 100 : 0,
      pctGmv: totalGmv > 0 ? (gmv / totalGmv) * 100 : 0,
    }
  })
  return { data: rows, sumber: 'supabase' }
}

export async function simpanGmv(rows: { tanggal: string; produkId: string; nama: string; gmv: number; unit: number; baru?: boolean }[]) {
  const { c, opsi } = await klienTulis()
  // pastikan produk ada (baris "baru" dari parser bisa belum terdaftar)
  const perlu = rows.filter((r) => r.baru)
  if (perlu.length) {
    const { error } = await c.from('produk').upsert(
      perlu.map((r) => ({
        id: r.produkId,
        sku: r.produkId,
        nama: r.nama,
        kategori: 'Belum diklasifikasi',
        harga: 0,
        komisi_pct: 0,
      })),
      { onConflict: 'id', ignoreDuplicates: true, ...opsi } as never,
    )
    if (error) throw error
  }
  const { error } = await c.from('gmv_harian').upsert(
    rows.map((r) => ({
      tanggal: r.tanggal,
      produk_id: r.produkId,
      nama_mentah: r.nama,
      gmv: r.gmv,
      unit: r.unit,
      input_mode: 'tempel',
    })),
    { onConflict: 'tanggal,produk_id', ...opsi } as never,
  )
  if (error) throw error
  return rows.length
}

// ------------------------------------------------------------------ aliran
export async function muatAliran(): Promise<{ data: Aliran[]; sumber: SumberData }> {
  const c = db()
  if (!c) return { data: aliranSeed, sumber: 'lokal' }
  const { data, error } = await c
    .from('aliran_pendapatan')
    .select('nama,aktif,prioritas,catatan')
    .order('id', { ascending: true })
  if (error) throw error
  if (!data?.length) return { data: aliranSeed, sumber: 'lokal' }
  return {
    data: data.map((r) => ({
      nama: r.nama as string,
      aktif: Boolean(r.aktif),
      prioritas: (r.prioritas as Aliran['prioritas']) ?? 'nanti',
      catatan: (r.catatan as string) ?? '',
    })),
    sumber: 'supabase',
  }
}

export async function ubahAliran(nama: string, aktif: boolean) {
  const { c, opsi } = await klienTulis()
  const { error } = await c
    .from('aliran_pendapatan')
    .update({ aktif, prioritas: aktif ? 'aktif' : 'uji', updated_at: new Date().toISOString() }, opsi as never)
    .eq('nama', nama)
  if (error) throw error
}

// ------------------------------------------------------------------ konten
export interface KontenRow {
  id?: number
  judul: string
  akun: string
  suka: number
  komentar: number
  tayangan: number | null
  status: 'juara' | 'duplikat' | 'mati' | 'normal'
  produkId?: string | null
}

export async function muatKonten(): Promise<{ data: KontenRow[]; sumber: SumberData }> {
  const c = db()
  if (!c) return { data: [], sumber: 'lokal' }
  const { data, error } = await c
    .from('konten')
    .select('id,judul,akun,suka,komentar,tayangan,status,produk_id')
    .order('suka', { ascending: false })
    .limit(200)
  if (error) throw error
  return {
    data: (data ?? []).map((r) => ({
      id: r.id as number,
      judul: r.judul as string,
      akun: r.akun as string,
      suka: Number(r.suka),
      komentar: Number(r.komentar),
      tayangan: r.tayangan === null ? null : Number(r.tayangan),
      status: (r.status as KontenRow['status']) ?? 'normal',
      produkId: (r.produk_id as string) ?? null,
    })),
    sumber: 'supabase',
  }
}

/** ringkasan cepat untuk badge status koneksi di header */
export async function cekKoneksi(): Promise<{ ok: boolean; pesan: string }> {
  const c = db()
  if (!c) return { ok: false, pesan: 'Belum terhubung — data disimpan di perangkat ini saja' }
  const { error, count } = await c.from('produk').select('id', { count: 'exact', head: true })
  if (error) return { ok: false, pesan: error.message }
  return { ok: true, pesan: `${count ?? 0} produk tersinkron` }
}

// ------------------------------------------------------------- mesin cuci
/** data kontradiksi (juara tayangan, nol GMV) — tidak ikut tabel GMV normal */
export const mesinCuci = mcuciSeed
