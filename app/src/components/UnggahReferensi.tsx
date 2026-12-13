import { useEffect, useMemo, useRef, useState } from 'react'
import { Badge, Panel } from './ui'
import { slotReferensi, type SlotReferensi } from '../data/promptVideo'

/**
 * Unggah referensi visual.
 *
 * Kenapa di browser, bukan ke database: gambar produk bisa 2–5 MB per file dan
 * satu produk butuh 2–3 sudut. Menyimpannya di Supabase berarti kuota habis
 * untuk hal yang sebenarnya hanya dipakai saat membuat video. `localStorage`
 * sudah cukup: gambar tetap ada setelah refresh dan bisa diunduh ulang.
 *
 * Batas 2 MB per gambar + kompres ke 1600 px supaya tidak memenuhi kuota
 * localStorage (~5 MB). Kalau lebih, pengguna diberi tahu dan diminta
 * screenshot ulang — bukan dipotong diam-diam.
 */

const KUNCI = 'kontenops.ref.v1'
const MAKS_MB = 2
const MAKS_PX = 1600

export interface GambarRef {
  /** data URL (base64) */
  src: string
  nama: string
  /** ukuran akhir dalam byte */
  ukuran: number
  /** waktu unggah */
  pada: number
}

type Simpanan = Record<string, GambarRef>

const baca = (): Simpanan => {
  try {
    const raw = localStorage.getItem(KUNCI)
    return raw ? (JSON.parse(raw) as Simpanan) : {}
  } catch {
    return {}
  }
}

const tulis = (v: Simpanan) => {
  try {
    localStorage.setItem(KUNCI, JSON.stringify(v))
    return true
  } catch {
    return false
  }
}

/** kompres di browser supaya muat di localStorage */
async function kompres(file: File): Promise<GambarRef> {
  const dataUrl = await new Promise<string>((res, rej) => {
    const r = new FileReader()
    r.onload = () => res(String(r.result))
    r.onerror = () => rej(new Error('Gambar tidak bisa dibaca'))
    r.readAsDataURL(file)
  })

  const img = await new Promise<HTMLImageElement>((res, rej) => {
    const i = new Image()
    i.onload = () => res(i)
    i.onerror = () => rej(new Error('Format gambar tidak didukung'))
    i.src = dataUrl
  })

  const skala = Math.min(1, MAKS_PX / Math.max(img.width, img.height))
  const w = Math.round(img.width * skala)
  const h = Math.round(img.height * skala)
  const c = document.createElement('canvas')
  c.width = w
  c.height = h
  const ctx = c.getContext('2d')
  if (!ctx) return { src: dataUrl, nama: file.name, ukuran: file.size, pada: Date.now() }
  ctx.drawImage(img, 0, 0, w, h)

  // turunkan kualitas sampai ≤ MAKS_MB
  let kualitas = 0.86
  let out = c.toDataURL('image/jpeg', kualitas)
  const byteDari = (s: string) => Math.round((s.length - 'data:image/jpeg;base64,'.length) * 0.75)
  while (byteDari(out) > MAKS_MB * 1024 * 1024 && kualitas > 0.4) {
    kualitas -= 0.12
    out = c.toDataURL('image/jpeg', kualitas)
  }
  return { src: out, nama: file.name, ukuran: byteDari(out), pada: Date.now() }
}

export function useReferensi() {
  const [peta, setPeta] = useState<Simpanan>({})
  const [galat, setGalat] = useState<string | null>(null)

  useEffect(() => {
    setPeta(baca())
  }, [])

  const simpan = async (kunci: string, file: File) => {
    setGalat(null)
    if (!file.type.startsWith('image/')) {
      setGalat('File harus berupa gambar (JPG/PNG).')
      return
    }
    if (file.size > 12 * 1024 * 1024) {
      setGalat('Gambar lebih dari 12 MB. Screenshot ulang atau perkecil dulu.')
      return
    }
    try {
      const g = await kompres(file)
      const baru = { ...peta, [kunci]: g }
      if (!tulis(baru)) {
        setGalat('Penyimpanan browser penuh. Hapus referensi lain dulu, lalu unggah lagi.')
        return
      }
      setPeta(baru)
    } catch (e) {
      setGalat(e instanceof Error ? e.message : 'Gagal memproses gambar')
    }
  }

  const hapus = (kunci: string) => {
    const baru = { ...peta }
    delete baru[kunci]
    tulis(baru)
    setPeta(baru)
  }

  const unggah = (file: File) => simpan(slotReferensi[0].kunci, file)

  return { peta, galat, unggah, simpan, hapus }
}

/** ringkas: slot mana yang sudah terisi */
export function hitungKesiapan(peta: Simpanan) {
  const wajib = slotReferensi.filter((s) => s.wajib)
  const terisi = wajib.filter((s) => peta[`${s.kunci}`])
  return { wajib: wajib.length, terisi: terisi.length, lengkap: terisi.length === wajib.length }
}

/**
 * Panel unggah. Dipakai di Studio Video (per produk) dan bisa dipakai ulang
 * di halaman lain.
 */
export function UnggahReferensi({
  produkKunci,
  ringkas = false,
}: {
  /** kunci penyimpanan, mis. `k18` supaya beda produk beda set gambar */
  produkKunci: string
  /** tampilkan versi ringkas satu baris saja */
  ringkas?: boolean
}) {
  const { peta, galat, simpan, hapus } = useReferensi()
  const [aktif, setAktif] = useState<SlotReferensi['kunci']>(slotReferensi[0].kunci)
  const [pratinjau, setPratinjau] = useState<string | null>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  // kunci penyimpanan diberi awalan produk supaya tidak tertukar
  const k = (s: SlotReferensi) => `${produkKunci}:${s.kunci}`
  const isi = useMemo(
    () => slotReferensi.filter((s) => peta[k(s)]).length,
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [peta, produkKunci],
  )
  const wajibKurang = slotReferensi.filter((s) => s.wajib && !peta[k(s)])

  return (
    <Panel
      title="Referensi visual produk"
      sub="Unggah foto asli supaya bentuk, warna, dan wajah tidak berubah di video AI"
      right={
        <Badge tone={wajibKurang.length === 0 ? 'ok' : 'warn'}>
          {isi}/{slotReferensi.length} terisi
        </Badge>
      }
    >
      <div className="space-y-2">
        {slotReferensi.map((s) => {
          const g = peta[k(s)]
          return (
            <div
              key={s.kunci}
              className={`flex items-center gap-2.5 rounded-xl border px-2.5 py-2 ${
                g ? 'border-brand/25 bg-brand/[0.04]' : s.wajib ? 'border-amber/25 bg-amber/[0.04]' : 'border-white/[0.07] bg-ink-900/40'
              }`}
            >
              {g ? (
                <button
                  onClick={() => setPratinjau(g.src)}
                  className="h-11 w-11 shrink-0 overflow-hidden rounded-lg border border-white/10"
                  title="Lihat lebih besar"
                >
                  <img src={g.src} alt={s.label} className="h-full w-full object-cover" />
                </button>
              ) : (
                <div className="grid h-11 w-11 shrink-0 place-items-center rounded-lg border border-dashed border-white/15 text-[15px] text-mute2">
                  +
                </div>
              )}

              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-1.5">
                  <span className="text-[11.5px] font-semibold text-slate-200">{s.label}</span>
                  {s.wajib && <span className="chip bg-amber/15 text-[8.5px] text-amber ring-1 ring-amber/25">wajib</span>}
                </div>
                <div className="text-[10px] leading-snug text-mute2">{s.peran}</div>
              </div>

              {g ? (
                <div className="flex shrink-0 items-center gap-1">
                  <span className="num text-[9px] text-mute2">{Math.round(g.ukuran / 1024)} KB</span>
                  <button className="btn-ghost !px-1.5 !py-0.5 !text-[10px] !text-rose" onClick={() => hapus(k(s))}>
                    hapus
                  </button>
                </div>
              ) : (
                <button
                  className="btn shrink-0 !px-2 !py-1 !text-[10px]"
                  onClick={() => {
                    setAktif(s.kunci)
                    inputRef.current?.click()
                  }}
                >
                  Unggah
                </button>
              )}
            </div>
          )
        })}
      </div>

      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => {
          const f = e.target.files?.[0]
          if (f) void simpan(`${produkKunci}:${aktif}`, f)
          e.target.value = ''
        }}
      />

      {galat && <p className="mt-2 text-[10.5px] text-rose">{galat}</p>}

      {wajibKurang.length > 0 ? (
        <p className="mt-2 rounded-lg border border-amber/20 bg-amber/[0.05] px-2.5 py-2 text-[10.5px] leading-relaxed text-amber/90">
          Minimal unggah <b>{wajibKurang[0].label.toLowerCase()}</b>. Tanpa gambar produk, AI akan mengarang bentuk
          barangnya — dan itu yang membuat video terlihat palsu.
        </p>
      ) : (
        <p className="mt-2 rounded-lg border border-brand/20 bg-brand/[0.05] px-2.5 py-2 text-[10.5px] leading-relaxed text-brand/90">
          Referensi wajib lengkap. Sekarang prompt bisa dikunci ke produk asli — jangan lupa centang “pakai referensi”
          saat menyalin prompt.
        </p>
      )}

      {!ringkas && (
        <details className="mt-2 text-[10.5px] text-mute2">
          <summary className="cursor-pointer text-brand-2">Panduan foto yang benar (buka)</summary>
          <ul className="mt-1.5 space-y-1 leading-relaxed">
            {slotReferensi.map((s) => (
              <li key={s.kunci}>
                · <span className="text-slate-300">{s.label}:</span> {s.panduan}
              </li>
            ))}
            <li>· Semua gambar disimpan di browser ini saja, tidak diunggah ke server.</li>
          </ul>
        </details>
      )}

      {pratinjau && (
        <div
          className="fixed inset-0 z-50 grid place-items-center bg-black/80 p-6"
          onClick={() => setPratinjau(null)}
          role="presentation"
        >
          <img src={pratinjau} alt="pratinjau" className="max-h-full max-w-full rounded-xl" />
        </div>
      )}
    </Panel>
  )
}
