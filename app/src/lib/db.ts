import { createClient, type SupabaseClient } from '@supabase/supabase-js'

/**
 * Konfigurasi Supabase.
 * Nilai diambil dari environment saat build (Vercel) atau dari dialog
 * "Hubungkan database" di aplikasi (disimpan di localStorage).
 *
 * Anon/publishable key memang dirancang publik — keamanan data dijaga RLS.
 * Aplikasi ini satu pengguna, jadi tidak ada login (lihat supabase/schema.sql).
 */
export interface KonfigDb {
  url: string
  kunci: string
}

const KUNCI_SIMPAN = 'kontenops.db.v1'

/** env build-time (Vite) — dipakai dulu bila ada */
const envDb: KonfigDb | null = (() => {
  const url = (import.meta.env.VITE_SUPABASE_URL as string | undefined)?.trim()
  const kunci = (import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined)?.trim()
  return url && kunci ? { url, kunci } : null
})()

/** baca konfigurasi yang tersimpan pengguna (mis. hasil dialog sambung) */
export function bacaKonfigDb(): KonfigDb | null {
  if (envDb) return envDb
  try {
    const raw = localStorage.getItem(KUNCI_SIMPAN)
    if (!raw) return null
    const p = JSON.parse(raw) as KonfigDb
    if (p?.url?.startsWith('https://') && p?.kunci) return p
  } catch {
    /* localStorage bisa diblokir */
  }
  return null
}

export function simpanKonfigDb(k: KonfigDb) {
  localStorage.setItem(KUNCI_SIMPAN, JSON.stringify(k))
  klienCache = undefined
}

/** URL & kunci yang sedang dipakai (untuk ditampilkan di dialog) */
export function konfigAktif(): KonfigDb | null {
  return bacaKonfigDb()
}

export function hapusKonfigDb() {
  localStorage.removeItem(KUNCI_SIMPAN)
  klienCache = undefined
}

let klienCache: SupabaseClient | null | undefined

export function db(): SupabaseClient | null {
  if (klienCache !== undefined) return klienCache
  const k = bacaKonfigDb()
  if (!k) {
    klienCache = null
    return null
  }
  try {
    klienCache = createClient(k.url, k.kunci, {
      auth: { persistSession: false, autoRefreshToken: false },
      global: { headers: { 'x-application-name': 'kontenops' } },
    })
  } catch {
    klienCache = null
  }
  return klienCache
}

export const dbAktif = () => db() !== null

/** pesan error ramah untuk UI */
export function pesanError(e: unknown): string {
  const m = e instanceof Error ? e.message : String(e)
  if (/Failed to fetch|NetworkError|Load failed/i.test(m))
    return 'Tidak bisa menghubungi database. Cek koneksi internet atau URL project.'
  if (/JWT|apikey|401|403/i.test(m)) return 'Kunci database ditolak. Periksa anon/publishable key.'
  if (/does not exist|42P01/i.test(m)) return 'Tabel belum ada. Jalankan supabase/schema.sql lebih dulu.'
  return m
}
