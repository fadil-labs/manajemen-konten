import { useState } from 'react'
import { hapusKonfigDb, pesanError, simpanKonfigDb } from '../lib/db'
import { cekKoneksi } from '../lib/repo'

/**
 * Dialog untuk menempelkan URL + anon/publishable key Supabase.
 * Muncul dari halaman Input Data. Setelah tersimpan, aplikasi memuat ulang
 * agar semua halaman membaca database, bukan data contoh.
 */
export default function SambungDb({ onTutup }: { onTutup: () => void }) {
  const [url, setUrl] = useState('')
  const [kunci, setKunci] = useState('')
  const [pesan, setPesan] = useState<{ t: 'ok' | 'err'; m: string } | null>(null)
  const [proses, setProses] = useState(false)

  const simpan = async () => {
    const u = url.trim().replace(/\/+$/, '')
    if (!/^https:\/\/[a-z0-9-]+\.supabase\.co$/i.test(u)) {
      setPesan({ t: 'err', m: 'URL harus berbentuk https://xxxx.supabase.co' })
      return
    }
    if (kunci.trim().length < 20) {
      setPesan({ t: 'err', m: 'Kunci terlalu pendek — salin anon/publishable key utuh.' })
      return
    }
    setProses(true)
    setPesan(null)
    simpanKonfigDb({ url: u, kunci: kunci.trim() })
    try {
      const c = await cekKoneksi()
      if (c.ok) {
        setPesan({ t: 'ok', m: `Berhasil: ${c.pesan}. Memuat ulang…` })
        setTimeout(() => window.location.reload(), 900)
      } else {
        hapusKonfigDb()
        setPesan({ t: 'err', m: `Gagal: ${c.pesan}` })
      }
    } catch (e) {
      hapusKonfigDb()
      setPesan({ t: 'err', m: pesanError(e) })
    } finally {
      setProses(false)
    }
  }

  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-black/70 p-4 backdrop-blur-sm" onClick={onTutup}>
      <div
        className="w-full max-w-[520px] rounded-2xl border border-white/[0.09] bg-ink-900 p-5 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start gap-3">
          <div className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-brand/12 text-[15px]">🔗</div>
          <div className="min-w-0 flex-1">
            <h2 className="text-[15px] font-semibold tracking-tight">Hubungkan ke Supabase</h2>
            <p className="mt-0.5 text-[11.5px] leading-relaxed text-mute">
              Supaya input tersimpan permanen dan bisa dibuka dari PC lain. Tabel sudah disiapkan —
              Anda hanya perlu menempel 2 nilai dari dashboard Supabase.
            </p>
          </div>
          <button onClick={onTutup} className="text-mute hover:text-slate-200" aria-label="Tutup">
            ✕
          </button>
        </div>

        <div className="mt-4 space-y-3">
          <label className="block">
            <div className="label mb-1.5">Project URL</div>
            <input
              className="input font-mono !text-[11.5px]"
              placeholder="https://abcdefghijkl.supabase.co"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              spellCheck={false}
            />
          </label>
          <label className="block">
            <div className="label mb-1.5">Anon / publishable key</div>
            <textarea
              className="input min-h-[62px] resize-y font-mono !text-[11px] leading-relaxed"
              placeholder="sb_publishable_… atau eyJhbGciOi…"
              value={kunci}
              onChange={(e) => setKunci(e.target.value)}
              spellCheck={false}
            />
          </label>

          <div className="rounded-xl border border-brand/15 bg-brand/[0.05] px-3 py-2.5 text-[10.5px] leading-relaxed text-brand/85">
            <div className="font-semibold">Di mana menemukannya?</div>
            Supabase → project Anda → <span className="font-mono">Project Settings</span> →
            <span className="font-mono"> API Keys</span>. Ambil yang <em>anon/publishable</em>, bukan service_role.
          </div>

          {pesan && (
            <div
              className={`rounded-xl border px-3 py-2 text-[11px] leading-relaxed ${
                pesan.t === 'ok'
                  ? 'border-brand/25 bg-brand/[0.07] text-brand'
                  : 'border-rose/30 bg-rose/[0.07] text-rose'
              }`}
            >
              {pesan.m}
            </div>
          )}

          <div className="flex gap-2 pt-1">
            <button className="btn btn-primary flex-1 !text-[11.5px]" onClick={() => void simpan()} disabled={proses}>
              {proses ? 'Menguji koneksi…' : 'Simpan & uji koneksi'}
            </button>
            <button className="btn !text-[11.5px]" onClick={onTutup}>
              Nanti
            </button>
          </div>

          <p className="text-[10px] leading-relaxed text-mute2">
            Kunci disimpan di browser ini saja (localStorage), tidak dikirim ke mana pun selain project Supabase Anda.
            Kunci anon aman dipublikasikan selama Row Level Security aktif — skrip di{' '}
            <span className="font-mono">supabase/schema.sql</span> sudah mengaturnya.
          </p>
        </div>
      </div>
    </div>
  )
}
