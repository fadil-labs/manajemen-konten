import { useState } from 'react'
import { bukaTulis, keluarTulis, pinBawaan, sesiTulis, setPinBaru } from '../lib/tulis'

/**
 * Gerbang kecil sebelum halaman Input Data bisa menyimpan.
 * Anon key bersifat publik, jadi tombol simpan dibuka dengan PIN yang hash-nya
 * juga dipakai policy RLS di Supabase. Bukan autentikasi penuh — lihat tulis.ts.
 */
export default function GerbangTulis({ onBuka }: { onBuka: () => void }) {
  const [pin, setPin] = useState('')
  const [pesan, setPesan] = useState<string | null>(null)
  const [proses, setProses] = useState(false)
  const [ganti, setGanti] = useState(false)

  const masuk = async () => {
    if (!pin.trim()) {
      setPesan('Isi PIN dulu.')
      return
    }
    setProses(true)
    setPesan(null)
    try {
      if (ganti) {
        if (pin.trim().length < 4) throw new Error('PIN minimal 4 karakter.')
        await setPinBaru(pin.trim())
        setPesan('PIN baru tersimpan. Membuka…')
        onBuka()
        return
      }
      const ok = await bukaTulis(pin)
      if (ok) {
        onBuka()
      } else {
        setPesan('PIN salah.')
      }
    } catch (e) {
      setPesan(e instanceof Error ? e.message : String(e))
    } finally {
      setProses(false)
    }
  }

  return (
    <div className="rounded-2xl border border-amber/20 bg-amber/[0.05] px-4 py-3.5">
      <div className="flex flex-wrap items-start gap-3">
        <div className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-amber/15 text-[14px]">🔒</div>
        <div className="min-w-0 flex-1">
          <div className="text-[12.5px] font-semibold text-amber">Mode baca</div>
          <p className="mt-0.5 text-[11px] leading-relaxed text-amber/80">
            Semua data bisa dilihat, tapi menyimpan perlu PIN. Ini menjaga database tetap aman meski
            kunci publik ada di dalam aplikasi.
          </p>
          <div className="mt-2.5 flex flex-wrap items-center gap-2">
            <input
              className="input !w-[132px] !py-1.5 !text-[12px]"
              type="password"
              inputMode="numeric"
              placeholder={ganti ? 'PIN baru' : 'PIN'}
              value={pin}
              onChange={(e) => setPin(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && void masuk()}
            />
            <button className="btn btn-primary !py-1.5 !text-[11px]" onClick={() => void masuk()} disabled={proses}>
              {proses ? '…' : ganti ? 'Simpan PIN' : 'Buka kunci'}
            </button>
            <button className="btn !py-1.5 !text-[11px]" onClick={() => { setGanti((g) => !g); setPin(''); setPesan(null) }}>
              {ganti ? 'Batal' : 'Ganti PIN'}
            </button>
          </div>
          {pesan && <p className="mt-1.5 text-[10.5px] font-medium text-rose">{pesan}</p>}
          {pinBawaan() && !ganti && (
            <p className="mt-1.5 text-[10.5px] leading-relaxed text-mute2">
              PIN awal <span className="font-mono font-semibold text-slate-300">1234</span> — segera ganti supaya
              hanya Anda yang bisa menulis.
            </p>
          )}
        </div>
      </div>
    </div>
  )
}

export function StatusTulis({ onChange }: { onChange: () => void }) {
  if (!sesiTulis()) return null
  return (
    <button
      onClick={() => {
        keluarTulis()
        onChange()
      }}
      className="flex items-center gap-1.5 rounded-lg border border-brand/25 bg-brand/[0.07] px-2.5 py-1.5 text-[10.5px] font-semibold text-brand"
      title="Kunci lagi halaman ini"
    >
      <span className="h-1.5 w-1.5 rounded-full bg-brand" /> Bisa menulis · kunci
    </button>
  )
}
