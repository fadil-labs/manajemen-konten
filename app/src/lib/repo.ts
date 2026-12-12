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

// ------------------------------------------------------------- katalog OCR
/** produk ringkas untuk pencocokan OCR (nama + harga dari katalog tarif riil) */
export async function muatProdukRingkas(): Promise<
  { id: string; sku: string; nama: string; harga: number; komisiPct: number }[]
> {
  const c = db()
  if (!c) return []
  const { data, error } = await c
    .from('produk')
    .select('id,sku,nama,harga,komisi_pct')
    .order('tarif_riil', { ascending: false })
    .limit(500)
  if (error) throw error
  return (data ?? []).map((r) => ({
    id: r.id as string,
    sku: (r.sku as string) ?? (r.id as string),
    nama: r.nama as string,
    harga: Number(r.harga ?? 0),
    komisiPct: Number(r.komisi_pct ?? 0),
  }))
}

export interface BarisTabel {
  mentah: string
  nama: string
  harga: number | null
  komisi: number | null
  sku?: string
  produkId?: string
  skor?: number
}

/**
 * Simpan hasil OCR screenshot "Produk show" ke tabel riset `katalog_ocr`.
 *
 * Ini BUKAN data GMV: yang dicatat adalah tarif yang terlihat di layar
 * (harga jual + estimasi komisi). Baris yang namanya cocok ke produk
 * database ditautkan ke produk itu, jadi riwayat tarif bisa dibandingkan
 * dengan tarif yang dipakai di halaman Katalog.
 */
export async function simpanKatalogOcr(
  rows: BarisTabel[],
  opsiTambahan: { yakin?: number; sumber?: string } = {},
) {
  if (!rows.length) return 0
  const { c, opsi } = await klienTulis()
  const { error } = await c.from('katalog_ocr').insert(
    rows.map((r) => {
      const harga = r.harga ?? 0
      const komisi = r.komisi ?? 0
      return {
        nama: r.nama,
        harga,
        komisi,
        produk_id: r.produkId ?? null,
        sku: r.sku ?? null,
        tarif_pct: harga > 0 && komisi > 0 ? Number(((komisi / harga) * 100).toFixed(2)) : null,
        yakin: opsiTambahan.yakin ?? null,
        sumber: opsiTambahan.sumber ?? 'ocr-screenshot',
      }
    }),
    opsi as never,
  )
  if (error) throw error
  return rows.length
}

export interface KatalogOcrRow extends BarisTabel {
  id: number
  tarifPct: number | null
  yakin: number | null
  sumber: string
  dicekPada: string
}

/** riwayat tarif hasil OCR, terbaru dulu */
export async function muatKatalogOcr(limit = 60): Promise<KatalogOcrRow[]> {
  const c = db()
  if (!c) return []
  const { data, error } = await c
    .from('katalog_ocr')
    .select('id,nama,harga,komisi,produk_id,sku,tarif_pct,yakin,sumber,dicek_pada')
    .order('dicek_pada', { ascending: false })
    .limit(limit)
  if (error) throw error
  return (data ?? []).map((r) => ({
    id: r.id as number,
    mentah: r.nama as string,
    nama: r.nama as string,
    harga: r.harga === null ? null : Number(r.harga),
    komisi: r.komisi === null ? null : Number(r.komisi),
    sku: (r.sku as string) ?? undefined,
    produkId: (r.produk_id as string) ?? undefined,
    tarifPct: r.tarif_pct === null ? null : Number(r.tarif_pct),
    yakin: r.yakin === null ? null : Number(r.yakin),
    sumber: (r.sumber as string) ?? 'ocr-screenshot',
    dicekPada: r.dicek_pada as string,
  }))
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
  /** tanggal tayang (YYYY-MM-DD) — dipakai jadwal untuk menutup slot */
  tayangPada?: string | null
  /** menit sejak tengah malam, mis. 690 = 11.30 */
  menitTayang?: number | null
}

export async function muatKonten(): Promise<{ data: KontenRow[]; sumber: SumberData }> {
  const c = db()
  if (!c) return { data: [], sumber: 'lokal' }
  const { data, error } = await c
    .from('konten')
    .select('id,judul,akun,suka,komentar,tayangan,status,produk_id,tayang_pada,menit_tayang')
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
      tayangPada: (r.tayang_pada as string) ?? null,
      menitTayang: r.menit_tayang === null ? null : Number(r.menit_tayang),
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

// ----------------------------------------------------------------- jadwal
/**
 * Catat bahwa sebuah konten benar-benar tayang. Inilah satu-satunya cara slot
 * jadwal tertutup: bukan centang, tapi bukti berupa baris di tabel konten.
 */
export async function tandaiTayang(baris: {
  judul: string
  akun: string
  tanggal: string
  menit: number
  produkId?: string
}) {
  const { c, opsi } = await klienTulis()
  const { error } = await c.from('konten').insert(
    {
      judul: baris.judul,
      akun: baris.akun,
      produk_id: baris.produkId ?? null,
      suka: 0,
      komentar: 0,
      tayangan: null,
      status: 'normal',
      tayang_pada: baris.tanggal,
      menit_tayang: baris.menit,
    },
    opsi as never,
  )
  if (error) throw error
  return true
}

// ------------------------------------------------------------- mesin cuci
/** data kontradiksi (juara tayangan, nol GMV) — tidak ikut tabel GMV normal */
export const mesinCuci = mcuciSeed

// ------------------------------------------------------------ alur produk
/**
 * Alur produk: menyimpan link affiliate + tarif hasil verifikasi manual per
 * peluang riset (r01..r18). Tanpa tabel ini, hasil riset hanya bisa dibaca —
 * tidak bisa dikerjakan.
 */
export interface AlurRow {
  kunci: string
  tahap?: string | null
  link_produk?: string | null
  harga_riil?: number | null
  komisi_riil?: number | null
  komisi_pct_riil?: number | null
  jumlah_pesaing?: number | null
  seller_iklan?: boolean | null
  catatan?: string | null
  dicek_pada?: string | null
}

export async function muatAlurProduk(): Promise<AlurRow[]> {
  const c = db()
  if (!c) return []
  const { data, error } = await c
    .from('produk_alur')
    .select('kunci,tahap,link_produk,harga_riil,komisi_riil,komisi_pct_riil,jumlah_pesaing,seller_iklan,catatan,dicek_pada')
    .limit(200)
  if (error) {
    // tabel belum dimigrasi → jangan gagalkan seluruh aplikasi
    if (/does not exist|42P01|schema cache/i.test(error.message)) return []
    throw error
  }
  return (data ?? []) as AlurRow[]
}

export async function simpanAlurProduk(baris: AlurRow) {
  const { c, opsi } = await klienTulis()
  const { error } = await c.from('produk_alur').upsert(
    {
      ...baris,
      updated_at: new Date().toISOString(),
    } as never,
    { onConflict: 'kunci', ...opsi } as never,
  )
  if (error) throw error
  return true
}

/**
 * Isi jam tayang konten yang belum punya jam.
 *
 * Kenapa perlu: konten lama (impor sheet) hanya menyimpan tanggal, tanpa jam.
 * Jadwal mencocokkan konten ke slot lewat jam, jadi tanpa jam semua slot
 * terlihat kosong meskipun kontennya ada. Alih-alih menebak jam di UI,
 * pengisian dilakukan sadar oleh pengguna dan tercatat ke database.
 */
export async function isiJamTayang(id: number, menit: number) {
  if (!Number.isInteger(menit) || menit < 0 || menit >= 24 * 60) {
    throw new Error('Jam harus di antara 00.00 dan 23.59')
  }
  const { c, opsi } = await klienTulis()
  const { error } = await c
    .from('konten')
    .update({ menit_tayang: menit }, opsi as never)
    .eq('id', id)
  if (error) throw error
  return true
}
