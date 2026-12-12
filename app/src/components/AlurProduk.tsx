import { useState } from 'react'
import { Badge } from './ui'
import { rp, rpShort } from '../lib/format'
import { URUTAN_TAHAP, tahapMeta, type AlurProduk } from '../data/alurProduk'

/**
 * Kartu alur: menunjukkan di tahap mana sebuah peluang berada dan tombol
 * untuk langkah berikutnya. Tombol berikutnya TIDAK muncul bila bukti tahap
 * sebelumnya belum ada — itu inti dari komponen ini.
 */
export function TahapBar({ tahap }: { tahap: AlurProduk['tahap'] }) {
  const i = URUTAN_TAHAP.indexOf(tahap)
  return (
    <div className="flex items-center gap-1" title={`Tahap: ${tahapMeta[tahap].label}`}>
      {URUTAN_TAHAP.map((t, idx) => (
        <span
          key={t}
          className={`h-1.5 flex-1 rounded-full ${
            idx < i ? 'bg-brand/60' : idx === i ? 'bg-brand' : 'bg-ink-700'
          }`}
        />
      ))}
    </div>
  )
}

export function TahapChip({ tahap }: { tahap: AlurProduk['tahap'] }) {
  const m = tahapMeta[tahap]
  return <Badge tone={m.tone}>{m.label}</Badge>
}

export function LangkahList({
  alur,
  onKe,
}: {
  alur: AlurProduk
  onKe: (ke: NonNullable<AlurProduk['langkah'][number]['ke']>, arg?: string, kunci?: string) => void
}) {
  return (
    <ol className="space-y-1.5">
      {alur.langkah.map((l, i) => {
        const m = tahapMeta[l.tahap]
        const bisaKlik = l.bisa && !!l.ke && !l.selesai
        return (
          <li
            key={l.tahap}
            className={`flex items-start gap-2 rounded-lg border px-2.5 py-2 ${
              l.selesai
                ? 'border-brand/20 bg-brand/[0.04]'
                : l.bisa
                  ? 'border-white/[0.09] bg-ink-900/50'
                  : 'border-white/[0.05] bg-ink-950/30 opacity-60'
            }`}
          >
            <span
              className={`num mt-[1px] grid h-4 w-4 shrink-0 place-items-center rounded text-[9px] font-bold ${
                l.selesai ? 'bg-brand/20 text-brand' : l.bisa ? 'bg-white/10 text-slate-200' : 'bg-white/5 text-mute2'
              }`}
            >
              {l.selesai ? '✓' : i + 1}
            </span>
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-1.5">
                <span className={`text-[10px] font-semibold uppercase tracking-wide ${l.selesai ? 'text-brand' : 'text-mute2'}`}>
                  {m.label}
                </span>
                {!l.selesai && !l.bisa && <span className="text-[9px] text-mute2">terkunci</span>}
              </div>
              <div className="text-[11px] leading-snug text-mute">{l.aksi}</div>
            </div>
            {bisaKlik && (
              <button
                className="btn shrink-0 !px-2 !py-1 !text-[10px]"
                onClick={() => onKe(l.ke!, l.arg, alur.kunci)}
              >
                {l.ke === 'verifikasi'
                  ? 'Verifikasi'
                  : l.ke === 'katalog'
                    ? 'Katalog'
                    : l.ke === 'studio'
                      ? 'Prompt'
                      : 'Jadwal'}
              </button>
            )}
          </li>
        )
      })}
    </ol>
  )
}

/** form verifikasi: satu-satunya jalan untuk menaikkan tahap ke "dicek" */
export function FormVerifikasi({
  alur,
  simpan,
  onSelesai,
}: {
  alur: AlurProduk
  simpan: (d: {
    linkProduk: string
    harga: number
    komisi: number
    pesaing?: number
    iklan?: boolean
    catatan?: string
  }) => Promise<void>
  onSelesai: () => void
}) {
  const [link, setLink] = useState(alur.linkProduk ?? '')
  const [harga, setHarga] = useState('')
  const [komisi, setKomisi] = useState('')
  const [pesaing, setPesaing] = useState('')
  const [catatan, setCatatan] = useState('')
  const [proses, setProses] = useState(false)
  const [galat, setGalat] = useState<string | null>(null)

  const pct = Number(harga) > 0 && Number(komisi) > 0 ? (Number(komisi) / Number(harga)) * 100 : 0
  const valid = link.trim().length > 8 && Number(harga) > 0 && Number(komisi) > 0

  const kirim = async () => {
    setProses(true)
    setGalat(null)
    try {
      await simpan({
        linkProduk: link.trim(),
        harga: Number(harga),
        komisi: Number(komisi),
        pesaing: pesaing ? Number(pesaing) : undefined,
        catatan: catatan.trim() || undefined,
      })
      onSelesai()
    } catch (e) {
      setGalat(e instanceof Error ? e.message : String(e))
    } finally {
      setProses(false)
    }
  }

  return (
    <div className="rounded-xl border border-amber/25 bg-amber/[0.04] p-3">
      <div className="text-[11.5px] font-semibold text-amber">Verifikasi dari layar Affiliate Center</div>
      <p className="mt-0.5 text-[10.5px] leading-snug text-mute">
        Buka produk di aplikasi TikTok, salin link, lalu isi harga & komisi apa adanya. Angka ini menggantikan
        benchmark di riset.
      </p>
      <div className="mt-2.5 grid gap-2 sm:grid-cols-2">
        <label className="sm:col-span-2">
          <div className="label mb-1">Link produk</div>
          <input
            className="input !py-1.5 !text-[11.5px]"
            placeholder="https://www.tiktok.com/view/product/…"
            value={link}
            onChange={(e) => setLink(e.target.value)}
          />
        </label>
        <label>
          <div className="label mb-1">Harga di layar (Rp)</div>
          <input
            className="input num !py-1.5 !text-[11.5px]"
            inputMode="numeric"
            placeholder="1430630"
            value={harga}
            onChange={(e) => setHarga(e.target.value.replace(/[^\d]/g, ''))}
          />
        </label>
        <label>
          <div className="label mb-1">Estimasi komisi (Rp)</div>
          <input
            className="input num !py-1.5 !text-[11.5px]"
            inputMode="numeric"
            placeholder="221740"
            value={komisi}
            onChange={(e) => setKomisi(e.target.value.replace(/[^\d]/g, ''))}
          />
        </label>
        <label>
          <div className="label mb-1">Jumlah kreator pesaing (opsional)</div>
          <input
            className="input num !py-1.5 !text-[11.5px]"
            inputMode="numeric"
            placeholder="mis. 12"
            value={pesaing}
            onChange={(e) => setPesaing(e.target.value.replace(/[^\d]/g, ''))}
          />
        </label>
        <label>
          <div className="label mb-1">Catatan (opsional)</div>
          <input
            className="input !py-1.5 !text-[11.5px]"
            placeholder="mis. stok menipis di seller ini"
            value={catatan}
            onChange={(e) => setCatatan(e.target.value)}
          />
        </label>
      </div>
      <div className="mt-2 flex flex-wrap items-center gap-2">
        {pct > 0 && (
          <span className="chip bg-brand/10 text-brand ring-1 ring-brand/20">
            tarif {pct.toFixed(2)}% = {rp(Number(komisi))}/penjualan
          </span>
        )}
        {Number(komisi) > 0 && (
          <span className="text-[10px] text-mute2">
            {Number(komisi) >= 45_000 ? 'di atas biaya produksi konten' : 'di bawah biaya produksi konten — jangan jadi konten utama'}
          </span>
        )}
        <button
          className="btn btn-primary ml-auto !px-3 !py-1.5 !text-[11px]"
          disabled={!valid || proses}
          onClick={() => void kirim()}
        >
          {proses ? 'Menyimpan…' : 'Simpan verifikasi'}
        </button>
      </div>
      {galat && <div className="mt-1.5 text-[10.5px] text-rose">{galat}</div>}
      {!valid && (
        <div className="mt-1.5 text-[10px] leading-snug text-mute2">
          Link + harga + komisi wajib terisi. Tanpa ketiganya, produk tetap di tahap “peluang”.
        </div>
      )}
    </div>
  )
}

/** ringkasan kecil: harga & tarif yang dipakai saat ini */
export function TarifRingkas({ alur }: { alur: AlurProduk }) {
  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[10.5px] text-mute2">
      {alur.katalogNo && <span>katalog #{alur.katalogNo}</span>}
      {alur.sku && <span className="font-mono text-[9.5px]">{alur.sku}</span>}
      {alur.promptIds.length > 0 && <span className="text-brand-2">{alur.promptIds.length} prompt</span>}
      {alur.linkProduk ? (
        <a
          href={alur.linkProduk}
          target="_blank"
          rel="noreferrer"
          className="text-brand underline decoration-brand/40 hover:decoration-brand"
        >
          link produk ↗
        </a>
      ) : (
        <span className="text-amber">link belum ada</span>
      )}
      {alur.dicekPada && <span>dicek {alur.dicekPada.slice(0, 10)}</span>}
    </div>
  )
}

/** tabel progres per tahap — dipakai di tab Alur */
export function ProgresTahap({ alur }: { alur: AlurProduk[] }) {
  return (
    <div className="grid grid-cols-5 gap-2">
      {URUTAN_TAHAP.map((t) => {
        const n = alur.filter((a) => a.tahap === t).length
        const m = tahapMeta[t]
        return (
          <div key={t} className="rounded-lg border border-white/[0.07] bg-ink-900/40 px-2.5 py-2">
            <div className="label">{m.label}</div>
            <div className="num mt-0.5 text-[16px] font-bold text-slate-100">{n}</div>
            <div className="mt-0.5 text-[9px] leading-tight text-mute2">{m.bukti}</div>
          </div>
        )
      })}
    </div>
  )
}

/** dipakai halaman lain: label singkat harga */
export const hargaShort = (n: number) => rpShort(n)
