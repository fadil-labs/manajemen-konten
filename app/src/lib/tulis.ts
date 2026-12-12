/**
 * Gerbang tulis (bukan autentikasi sungguhan).
 *
 * Kenapa ada: aplikasi ini statis, jadi anon key ada di bundle dan bisa dibaca
 * siapa pun. Tanpa gerbang, orang lain yang menemukan bundle itu bisa menulis
 * ke database Anda. Dengan gerbang ini, halaman baca tetap publik, tapi tombol
 * simpan hanya muncul setelah PIN benar. PIN disimpan sebagai hash SHA-256 di
 * browser; yang dikirim ke Supabase adalah hash itu juga (header `x-tulis`),
 * dan policy RLS hanya mengizinkan INSERT/UPDATE bila nilainya cocok.
 *
 * Catatan jujur: ini menahan iseng, bukan penyerang serius. Kalau nanti butuh
 * keamanan sebenarnya, aktifkan Supabase Auth + policy `to authenticated`,
 * lalu hapus gerbang ini. Jangan taruh rahasia sebenarnya di sini.
 *
 * PENTING — ganti PIN harus di dua tempat:
 *  1. di sini (browser menyimpan hash baru), dan
 *  2. di Supabase: `select public.ganti_hash_tulis('<hash_baru>');`
 * Bila hanya (1), penyimpanan akan ditolak RLS dengan pesan izin.
 * Lihat supabase/README.md.
 */
const KUNCI_SIMPAN = 'kontenops.tulis.v1'
const KUNCI_AKTIF = 'kontenops.tulis.aktif'

async function sha256(teks: string): Promise<string> {
  if (!globalThis.crypto?.subtle) return ''
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(teks))
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('')
}

/** hash bawaan: PIN awal "1234" — ganti dari menu Sambung database */
const HASH_BAWAAN = '03ac674216f3e15c761ee1a5e255f067953623c8b388b4459e13f978d7c846f4'

export async function hashPin(pin: string) {
  return sha256(`kontenops:${pin.trim()}`)
}

export function hashTersimpan(): string {
  try {
    return localStorage.getItem(KUNCI_SIMPAN) ?? HASH_BAWAAN
  } catch {
    return HASH_BAWAAN
  }
}

export function pinBawaan() {
  return hashTersimpan() === HASH_BAWAAN
}

export async function setPinBaru(pin: string) {
  const h = await hashPin(pin)
  if (!h) throw new Error('Browser ini tidak mendukung crypto.subtle (butuh HTTPS).')
  localStorage.setItem(KUNCI_SIMPAN, h)
  localStorage.setItem(KUNCI_AKTIF, '1')
  return h
}

export function sesiTulis(): boolean {
  try {
    return localStorage.getItem(KUNCI_AKTIF) === '1'
  } catch {
    return false
  }
}

export function keluarTulis() {
  try {
    localStorage.removeItem(KUNCI_AKTIF)
  } catch {
    /* abaikan */
  }
}

export async function bukaTulis(pin: string): Promise<boolean> {
  const h = await hashPin(pin)
  if (!h || h !== hashTersimpan()) return false
  localStorage.setItem(KUNCI_AKTIF, '1')
  return true
}

/** header yang dikirim bersama setiap request tulis */
export async function headerTulis(): Promise<Record<string, string> | null> {
  const h = hashTersimpan()
  return h ? { 'x-tulis': h } : null
}
