import { useMemo, useState } from 'react'
import { Badge, Panel } from './ui'
import {
  buatBrief,
  metaGenerator,
  promptUntukGenerator,
  shotTemplate,
  slotReferensi,
  templatePilar,
  type Generator,
  type PilarKonten,
  type SlotReferensi,
} from '../data/promptVideo'
import { produkRiil } from '../data/tiktokRiil'
import { useReferensi } from './UnggahReferensi'

/**
 * PEMBUAT PROMPT VIDEO
 *
 * Ini jawaban untuk dua kebutuhan sekaligus:
 *  1. Prompt harus menghasilkan visual yang MIRIP PRODUK ASLI → identitas
 *     produk dikunci lewat foto referensi, bukan dideskripsikan dengan kata
 *     sifat. Prompt yang menyebut "kasur biru" akan dikarang; prompt yang
 *     menyebut "produk dari gambar referensi 1, jangan ubah bentuk" akan
 *     mengikuti foto.
 *  2. Prompt harus MUDAH DIPAKAI di berbagai generator → lima tombol
 *     generator, tiap tombol menghasilkan format yang sesuai kebiasaan model
 *     itu (Veo: kamera→subjek→aksi→audio; Kling: gerakan saja; Sora: blok).
 *
 * Hasil akhir tetap satu kotak teks yang bisa disalin. Tidak ada API
 * generator yang dipanggil dari aplikasi — biaya dan kualitas ditentukan
 * setelah Anda menempelkannya di generator pilihan.
 */

const salin = async (teks: string) => {
  try {
    await navigator.clipboard.writeText(teks)
    return true
  } catch {
    return false
  }
}

const labelReferensi: Record<SlotReferensi['kunci'], string> = {
  'produk-depan': 'produk depan',
  'produk-sisi': 'produk samping',
  'produk-detail': 'detail bahan',
  model: 'wajah model',
  ruangan: 'ruangan',
}

/** identitas default per produk — dipakai sebagai pengunci, bukan deskripsi bebas */
const identitasProduk: Record<string, string> = {
  kasur: 'a thick blue-and-white patterned foam mattress with stitched quilting, roughly 10 cm thick, soft fabric edge',
  sofa: 'a low grey fabric sofa with tight seams, slightly textured weave, thick seat cushion',
  tv: 'a flat LED TV with ultra-thin black bezel and a slim metal stand',
  elektronik: 'a small white-and-grey household appliance with a matte plastic body and a single round button',
  dapur: 'a white kitchen appliance with a clear plastic jug and a silver metal base',
  pendingin: 'a compact cylindrical humidifier with a translucent water tank and a mist nozzle on top',
  'mesin-cuci': 'a white top-load washing machine with a transparent round lid and a digital panel',
}

export function PembuatPrompt({ produkAwal }: { produkAwal?: string }) {
  const [generator, setGenerator] = useState<Generator>('veo')
  const [pilar, setPilar] = useState<PilarKonten>('demo-pakai')
  const [produkKunci, setProdukKunci] = useState<string>(produkAwal ?? produkRiil[0].pid)
  const [pakaiRef, setPakaiRef] = useState(true)
  const [salinan, setSalinan] = useState<string | null>(null)

  const produk = produkRiil.find((p) => p.pid === produkKunci) ?? produkRiil[0]
  const { peta } = useReferensi()

  const refTersedia = useMemo(
    () =>
      slotReferensi
        .filter((s) => peta[`${produk.pid}:${s.kunci}`])
        .map((s) => s.kunci)
        .filter((k) => ['produk-depan', 'produk-sisi', 'produk-detail', 'model', 'ruangan'].includes(k)) as SlotReferensi['kunci'][],
    [peta, produk.pid],
  )

  const brief = useMemo(
    () =>
      buatBrief({
        namaProduk: produk.nama,
        identitas: identitasProduk[produk.kategori] ?? produk.nama,
        pilar,
        referensi: pakaiRef ? refTersedia : [],
      }),
    [produk, pilar, pakaiRef, refTersedia],
  )

  const hasil = useMemo(
    () => promptUntukGenerator(brief, generator, pakaiRef ? refTersedia : []),
    [brief, generator, pakaiRef, refTersedia],
  )

  const meta = metaGenerator.find((m) => m.id === generator)!
  const tpl = templatePilar.find((t) => t.id === pilar)!
  const shot = shotTemplate[pilar]
  const refWajibKurang = !peta[`${produk.pid}:produk-depan`]

  const metaRef = metaGenerator.find((m) => m.id === generator)!
  const refTerlalu = refTersedia.length > (metaRef.refMaks ?? 3)

  return (
    <Panel
      title="Pembuat prompt video"
      sub="Satu brief, lima format generator — visual dikunci ke foto produk asli"
      right={
        <Badge tone={refWajibKurang && pakaiRef ? 'warn' : 'ok'}>
          {pakaiRef ? `${refTersedia.length} referensi` : 'tanpa referensi'}
        </Badge>
      }
    >
      <div className="space-y-3">
        {/* produk */}
        <div className="grid gap-2 sm:grid-cols-2">
          <label className="block">
            <span className="label">Produk</span>
            <select
              className="input mt-1 !py-1.5 !text-[11.5px]"
              value={produkKunci}
              onChange={(e) => setProdukKunci(e.target.value)}
            >
              {produkRiil.map((p) => (
                <option key={p.pid} value={p.pid}>
                  {p.nama} · {p.toko}
                </option>
              ))}
            </select>
          </label>
          <label className="block">
            <span className="label">Pilar konten</span>
            <select
              className="input mt-1 !py-1.5 !text-[11.5px]"
              value={pilar}
              onChange={(e) => setPilar(e.target.value as PilarKonten)}
            >
              {templatePilar.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.nama}
                </option>
              ))}
            </select>
          </label>
        </div>

        {/* generator */}
        <div>
          <span className="label">Generator tujuan</span>
          <div className="mt-1 flex flex-wrap gap-1.5">
            {metaGenerator.map((g) => (
              <button
                key={g.id}
                onClick={() => setGenerator(g.id)}
                className={`rounded-lg border px-2 py-1 text-[10.5px] font-semibold transition ${
                  generator === g.id
                    ? 'border-brand/40 bg-brand/[0.1] text-brand'
                    : 'border-white/10 text-mute hover:border-white/20 hover:text-slate-200'
                }`}
              >
                {g.nama.replace('Google ', '').replace(' 3.0', '').replace(' 3.1', '').replace(' 2.0', '')}
              </button>
            ))}
          </div>
        </div>

        {/* info generator */}
        <div className="rounded-xl border border-white/[0.07] bg-ink-900/40 px-2.5 py-2">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[10px]">
            <span className="text-brand-2">Kuat untuk: {meta.kuat}</span>
            <span className="text-mute2">Referensi: {meta.refMaks ?? '—'} gambar</span>
          </div>
          <div className="mt-1 text-[10px] text-mute">Setelan di UI: {meta.setelan}</div>
          <div className="mt-1 text-[10px] leading-relaxed text-amber/90">{meta.catatan}</div>
        </div>

        {/* referensi */}
        <div className="flex flex-wrap items-center gap-2 rounded-xl border border-white/[0.07] bg-ink-900/40 px-2.5 py-2">
          <label className="flex cursor-pointer items-center gap-1.5 text-[11px]">
            <input
              type="checkbox"
              checked={pakaiRef}
              onChange={(e) => setPakaiRef(e.target.checked)}
              className="accent-brand"
            />
            Kunci ke foto referensi
          </label>
          {pakaiRef && (
            <div className="flex flex-wrap gap-1">
              {refTersedia.length === 0 ? (
                <span className="text-[10px] text-rose">belum ada foto — unggah di panel Referensi visual</span>
              ) : (
                refTersedia.map((r) => (
                  <span key={r} className="chip bg-brand/12 text-[9px] text-brand ring-1 ring-brand/20">
                    {labelReferensi[r]}
                  </span>
                ))
              )}
            </div>
          )}
          {refTerlalu && (
            <span className="text-[10px] text-amber">
              {meta.nama} hanya menerima {meta.refMaks} gambar — pakai 3 pertama.
            </span>
          )}
        </div>

        {/* ringkas shot */}
        <div className="grid gap-2 sm:grid-cols-2">
          <div className="rounded-lg border border-white/[0.06] bg-ink-950/40 px-2.5 py-2">
            <div className="label">Aksi satu shot</div>
            <div className="mt-0.5 text-[10.5px] leading-snug text-slate-300">{shot.aksi}</div>
          </div>
          <div className="rounded-lg border border-white/[0.06] bg-ink-950/40 px-2.5 py-2">
            <div className="label">Kamera</div>
            <div className="mt-0.5 text-[10.5px] leading-snug text-slate-300">{shot.kamera}</div>
          </div>
        </div>

        {/* hasil */}
        <div>
          <div className="mb-1.5 flex items-center gap-2">
            <span className="label">Prompt siap tempel</span>
            <Badge tone="mute">Bahasa Inggris</Badge>
            <span className="ml-auto text-[9.5px] text-mute2">{hasil.length} karakter</span>
          </div>
          <pre className="max-h-[300px] overflow-auto whitespace-pre-wrap rounded-xl border border-white/[0.08] bg-ink-950/80 p-3 text-[10.6px] leading-relaxed text-slate-300">
            {hasil}
          </pre>
          <div className="mt-2 flex flex-wrap gap-1.5">
            <button
              className="btn btn-primary !text-[11px]"
              onClick={async () => {
                const ok = await salin(hasil)
                setSalinan(ok ? 'prompt' : 'err')
                setTimeout(() => setSalinan(null), 1800)
              }}
            >
              {salinan === 'prompt' ? '✓ Tersalin' : '⧉ Salin prompt'}
            </button>
            <button
              className="btn !text-[11px]"
              onClick={async () => {
                const teks = [
                  `NEGATIVE PROMPT (paste kalau generator mendukung):`,
                  brief.larangan.join(', '),
                  '',
                  `DISPLAY TEXT untuk editor (jangan taruh di prompt):`,
                  `"${tpl.hook[0]}" lalu CTA di 2 detik terakhir`,
                  '',
                  `VO (rekam sendiri, jangan andalkan AI):`,
                  tpl.hook[0],
                ].join('\n')
                const ok = await salin(teks)
                setSalinan(ok ? 'lengkap' : 'err')
                setTimeout(() => setSalinan(null), 1800)
              }}
            >
              {salinan === 'lengkap' ? '✓ Tersalin' : '⧉ Salin + negative + display text'}
            </button>
            <button
              className="btn !text-[11px]"
              onClick={async () => {
                const ok = await salin(brief.larangan.join(', '))
                setSalinan(ok ? 'neg' : 'err')
                setTimeout(() => setSalinan(null), 1800)
              }}
            >
              {salinan === 'neg' ? '✓' : 'Negative saja'}
            </button>
          </div>
          {salinan === 'err' && (
            <p className="mt-1.5 text-[10px] text-rose">Browser menolak clipboard. Salin manual dari kotak di atas.</p>
          )}
        </div>

        {/* alasan pilar */}
        <div className="rounded-xl border border-brand/15 bg-brand/[0.04] px-2.5 py-2">
          <div className="text-[10.5px] font-semibold text-brand">Kenapa pilar “{tpl.nama}”</div>
          <p className="mt-0.5 text-[10.5px] leading-relaxed text-brand/85">{tpl.dipakaiKarena}</p>
          <div className="mt-1.5 flex flex-wrap gap-1.5">
            {tpl.hook.map((h) => (
              <span key={h} className="rounded-md bg-white/[0.06] px-1.5 py-0.5 text-[9.5px] text-slate-300">
                “{h}”
              </span>
            ))}
          </div>
          <p className="mt-1.5 text-[10px] leading-relaxed text-mute2">
            <span className="text-amber">Hati-hati:</span> {tpl.hatiHati}
          </p>
          <p className="mt-1 text-[10px] leading-relaxed text-mute2">
            <span className="text-slate-300">Buka dengan:</span> {tpl.bukaDengan}
          </p>
        </div>
      </div>
    </Panel>
  )
}
