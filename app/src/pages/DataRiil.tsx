import { useMemo, useState } from 'react'
import { rp, rpShort, nf } from '../lib/format'
import { Alert, Badge, Bar, Panel, Td, Th } from '../components/ui'
import {
  dashboardPekan,
  gmvPerSeratus,
  efisiensiKonten,
  jebakanGmv,
  produkRiil,
  ringkasRiil,
  sudahMenghasilkan,
  temuanRiil,
  videoPerPenjualan,
  linkProduk,
  type ProdukRiil,
} from '../data/tiktokRiil'

/**
 * DATA RIIL — halaman yang menjawab "apa yang sebenarnya terjadi".
 *
 * Isinya bukan benchmark pasar. Ini hasil ekspor 148 pesanan TikTok Affiliate
 * plus screenshot dashboard video/produk. Halaman ini sengaja menampilkan
 * angka yang TIDAK enak dilihat (tarif efektif 0,8%, 39% pesanan batal)
 * karena itulah yang mengubah keputusan.
 */

type Urut = 'gmv' | 'komisi' | 'rate' | 'batal'

const rateEfektif = (p: ProdukRiil) => (p.gmv > 0 ? (p.komisi / p.gmv) * 100 : 0)
const ratePotensi = (p: ProdukRiil) => (p.gmv > 0 ? (p.komisiPotensi / p.gmv) * 100 : 0)

export default function DataRiil() {
  const [urut, setUrut] = useState<Urut>('komisi')
  const r = ringkasRiil

  const baris = useMemo(() => {
    const d = [...produkRiil]
    if (urut === 'gmv') d.sort((a, b) => b.gmv - a.gmv)
    if (urut === 'komisi') d.sort((a, b) => b.komisi - a.komisi || b.komisiPotensi - a.komisiPotensi)
    if (urut === 'rate') d.sort((a, b) => ratePotensi(b) - ratePotensi(a))
    if (urut === 'batal') d.sort((a, b) => b.batal / b.pesanan - a.batal / a.pesanan)
    return d
  }, [urut])

  const maksKomisi = Math.max(...produkRiil.map((p) => p.komisi), 1)
  const maksGmv = Math.max(...produkRiil.map((p) => p.gmv), 1)

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-end gap-3">
        <div>
          <h1 className="text-[22px] font-semibold tracking-tight">Data Riil TikTok Affiliate</h1>
          <p className="mt-0.5 text-[12.5px] text-mute">
            148 pesanan · 16 Sep – 12 Des 2026 · ekspor resmi dashboard, bukan benchmark
          </p>
        </div>
        <div className="ml-auto flex flex-wrap gap-2">
          <Badge tone="ok">sumber: affiliate_orders.xlsx</Badge>
          <Badge tone="info">21 screenshot dashboard</Badge>
        </div>
      </div>

      {/* angka utama: yang dibayar vs yang dijanjikan */}
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {[
          { l: 'GMV 148 pesanan', v: rpShort(r.gmv), s: `${r.pesanan} pesanan · ${r.unit} unit`, t: 'slate' },
          { l: 'Komisi benar-benar cair', v: rp(r.komisi), s: `rate efektif ${(r.rateEfektif * 100).toFixed(2)}%`, t: 'brand' },
          {
            l: 'Komisi bila semua lunas',
            v: rp(r.potensi),
            s: `${rp(r.potensi - r.komisi)} tidak pernah cair`,
            t: 'amber',
          },
          {
            l: 'Pesanan batal',
            v: `${Math.round(r.batalPct * 100)}%`,
            s: `${r.batal} dari ${r.pesanan} tidak dibayar`,
            t: 'rose',
          },
        ].map((x) => (
          <div key={x.l} className="panel p-3.5">
            <div className="label">{x.l}</div>
            <div
              className={`num mt-1.5 text-[21px] font-bold ${
                x.t === 'brand'
                  ? 'text-brand'
                  : x.t === 'amber'
                    ? 'text-amber'
                    : x.t === 'rose'
                      ? 'text-rose'
                      : 'text-slate-100'
              }`}
            >
              {x.v}
            </div>
            <div className="mt-0.5 text-[10.5px] leading-snug text-mute2">{x.s}</div>
          </div>
        ))}
      </div>

      {/* perbandingan janji vs kenyataan */}
      <Panel
        title="Tarif di layar vs uang yang masuk"
        sub="Inilah alasan halaman ini dibuat — dua angka ini berbeda jauh"
      >
        <div className="space-y-3">
          <div>
            <div className="flex items-baseline justify-between gap-2 text-[11px]">
              <span className="text-mute">Tarif rata-rata katalog (yang dijanjikan)</span>
              <span className="num font-bold text-slate-200">8,43%</span>
            </div>
            <div className="mt-1 h-2 overflow-hidden rounded-full bg-ink-700">
              <div className="h-full rounded-full bg-slate-500" style={{ width: '100%' }} />
            </div>
          </div>
          <div>
            <div className="flex items-baseline justify-between gap-2 text-[11px]">
              <span className="text-mute">Rate bila semua pesanan lunas</span>
              <span className="num font-bold text-amber">{(r.ratePotensi * 100).toFixed(2)}%</span>
            </div>
            <div className="mt-1 h-2 overflow-hidden rounded-full bg-ink-700">
              <div
                className="h-full rounded-full bg-amber"
                style={{ width: `${Math.min(100, (r.ratePotensi / 0.0843) * 100)}%` }}
              />
            </div>
          </div>
          <div>
            <div className="flex items-baseline justify-between gap-2 text-[11px]">
              <span className="text-mute">Rate yang benar-benar cair</span>
              <span className="num font-bold text-brand">{(r.rateEfektif * 100).toFixed(2)}%</span>
            </div>
            <div className="mt-1 h-2 overflow-hidden rounded-full bg-ink-700">
              <div className="h-full rounded-full bg-brand" style={{ width: `${(r.rateEfektif / 0.0843) * 100}%` }} />
            </div>
          </div>
        </div>
        <p className="mt-3 rounded-lg border border-rose/20 bg-rose/[0.05] px-2.5 py-2 text-[10.8px] leading-relaxed text-rose/90">
          Selisih 8,43% → {(r.rateEfektif * 100).toFixed(2)}% bukan karena hitungan salah: {r.batal} pesanan batal dan
          sebagian produk tarifnya hanya 1–3%. Kesimpulannya satu — <b>pilih produk dari rate yang sudah cair, bukan
          dari tarif di layar.</b>
        </p>
      </Panel>

      {/* tabel produk */}
      <Panel
        title="19 produk yang benar-benar menghasilkan pesanan"
        sub="Komisi = uang yang sudah dibayar. Potensi = bila semua pesanan lunas."
        right={
          <div className="flex flex-wrap gap-1 rounded-lg border border-white/[0.08] bg-ink-900/70 p-1">
            {(
              [
                ['komisi', 'komisi'],
                ['gmv', 'GMV'],
                ['rate', 'tarif'],
                ['batal', 'batal'],
              ] as const
            ).map(([v, l]) => (
              <button
                key={v}
                onClick={() => setUrut(v)}
                className={`rounded px-2 py-1 text-[10.5px] font-semibold ${
                  urut === v ? 'bg-ink-700 text-slate-100' : 'text-mute'
                }`}
              >
                {l}
              </button>
            ))}
          </div>
        }
        pad={false}
      >
        <div className="scroll-x">
          <table className="w-full min-w-[760px]">
            <thead>
              <tr>
                <Th>Produk</Th>
                <Th right>GMV</Th>
                <Th right>Komisi cair</Th>
                <Th right>Potensi</Th>
                <Th right>Pesanan</Th>
                <Th right>Rate</Th>
                <Th right>Link</Th>
              </tr>
            </thead>
            <tbody>
              {baris.map((p) => (
                <tr key={p.pid} className="hover:bg-white/[0.02]">
                  <Td>
                    <div className="max-w-[250px]">
                      <div className="truncate text-[12px] font-medium">{p.nama}</div>
                      <div className="text-[10px] text-mute2">
                        {p.toko} · tarif {p.tarif.map((t) => `${t}%`).join(' / ')}
                      </div>
                    </div>
                  </Td>
                  <Td right className="!font-normal">
                    <div className="num">{rpShort(p.gmv)}</div>
                    <div className="mt-0.5 ml-auto w-[46px]">
                      <Bar value={p.gmv} max={maksGmv} tone="violet" />
                    </div>
                  </Td>
                  <Td right>
                    <span className={`num text-[12px] font-bold ${p.komisi > 0 ? 'text-brand' : 'text-mute2'}`}>
                      {p.komisi > 0 ? rp(p.komisi) : '—'}
                    </span>
                    {p.komisi > 0 && (
                      <div className="mt-0.5 ml-auto w-[46px]">
                        <Bar value={p.komisi} max={maksKomisi} tone="brand" />
                      </div>
                    )}
                  </Td>
                  <Td right className="!text-[11px] !text-amber">{rp(p.komisiPotensi)}</Td>
                  <Td right className="!text-[11px]">
                    {p.pesanan}
                    <div className="text-[9.5px] text-mute2">
                      {p.bayar} lunas · {p.batal} batal
                    </div>
                  </Td>
                  <Td right>
                    <span
                      className={`num text-[11px] font-bold ${
                        ratePotensi(p) >= 6 ? 'text-brand' : ratePotensi(p) >= 3 ? 'text-amber' : 'text-rose'
                      }`}
                    >
                      {ratePotensi(p).toFixed(2)}%
                    </span>
                    <div className="text-[9px] text-mute2">cair {rateEfektif(p).toFixed(2)}%</div>
                  </Td>
                  <Td right>
                    <a
                      href={linkProduk(p)}
                      target="_blank"
                      rel="noreferrer"
                      className="text-[10.5px] text-brand-2 underline decoration-dotted underline-offset-2 hover:text-brand"
                    >
                      buka
                    </a>
                  </Td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="border-t border-white/[0.06] px-4 py-2.5 text-[10.5px] leading-relaxed text-mute2">
          {sudahMenghasilkan.length} dari {produkRiil.length} produk pernah menghasilkan komisi. {jebakanGmv.length}{' '}
          produk punya GMV ≥ Rp 1 jt tapi komisi Rp 0 — itu bukan target, itu pelajaran.
        </div>
      </Panel>

      {/* temuan */}
      <div className="grid gap-4 xl:grid-cols-2">
        <Panel title="Enam temuan dari data sendiri" sub="Yang mengubah cara memilih produk">
          <div className="space-y-2">
            {temuanRiil.map((t) => (
              <Alert
                key={t.judul}
                icon={t.nada === 'bad' ? '⚠' : t.nada === 'warn' ? '!' : t.nada === 'ok' ? '✓' : 'i'}
                tone={t.nada}
                title={t.judul}
              >
                {t.isi}
              </Alert>
            ))}
          </div>
        </Panel>

        <div className="space-y-4">
          <Panel title="Efisiensi konten" sub="GMV per 100 tayangan — jangan pakai per-1.000 untuk video <200 views">
            <div className="space-y-2">
              {[...efisiensiKonten]
                .sort((a, b) => b.gmvPer1k - a.gmvPer1k)
                .slice(0, 8)
                .map((k) => (
                  <div key={k.video}>
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="min-w-0 flex-1 truncate text-[11px] text-slate-200">{k.judul}</span>
                      <span className={`num text-[11px] font-bold ${k.gmv > 0 ? 'text-brand' : 'text-rose'}`}>
                        {k.gmv > 0 ? rpShort(gmvPerSeratus(k)) : 'Rp 0'}
                      </span>
                    </div>
                    <div className="mt-0.5 flex items-center gap-2">
                      <div className="h-[4px] flex-1 overflow-hidden rounded-full bg-ink-700">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-brand-2 to-brand"
                          style={{ width: `${Math.min(100, (gmvPerSeratus(k) / 2000000) * 100)}%` }}
                        />
                      </div>
                      <span className="num w-[68px] shrink-0 text-right text-[9px] text-mute2">
                        {nf(k.tayangan)} views
                      </span>
                    </div>
                  </div>
                ))}
            </div>
            <p className="mt-2.5 text-[10.5px] leading-relaxed text-mute2">
              Video “TV 32 inch Samsung” hanya 27 tayangan tapi GMV Rp 2,3 jt — artinya satu orang yang tepat membeli,
              bukan bahwa video ini efisien. Video kasur 26 Agustus 3.800 tayangan → 5 unit adalah bukti yang lebih
              kuat. Yang tidak bekerja: {dashboardPekan[0].video} video pekan ini yang hanya menghasilkan{' '}
              {dashboardPekan[0].unit} unit.
            </p>
          </Panel>

          <Panel title="Dashboard pekan berjalan" sub="Dari screenshot “Data utama”">
            <div className="space-y-2">
              {dashboardPekan.map((d) => (
                <div key={d.periode} className="rounded-lg border border-white/[0.06] bg-ink-950/40 px-2.5 py-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-semibold text-slate-200">{d.periode}</span>
                    <span className="num text-[11px] font-bold text-brand">{rpShort(d.gmv)}</span>
                  </div>
                  <div className="mt-0.5 grid grid-cols-2 gap-x-2 text-[9.5px] text-mute2">
                    <span>{nf(d.tayangan)} tayangan</span>
                    <span>{d.video} video</span>
                    <span>{d.unit} produk terjual</span>
                    <span>{d.sku} pesanan SKU</span>
                  </div>
                  <div className="mt-1 flex gap-2 text-[9px]">
                    <span className={d.deltaGmv.startsWith('+') ? 'text-brand' : 'text-rose'}>
                      GMV {d.deltaGmv} {d.deltaDari}
                    </span>
                    <span className={d.deltaTayangan.startsWith('+') ? 'text-brand' : 'text-rose'}>
                      tayangan {d.deltaTayangan}
                    </span>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-2.5 rounded-lg border border-amber/20 bg-amber/[0.05] px-2.5 py-2 text-[10.5px] leading-relaxed text-amber/90">
              Rata-rata <b>{videoPerPenjualan.toFixed(1)} video</b> untuk 1 penjualan. Membuat 30 video/hari tanpa
              memperbaiki pola = 30 video yang tidak menjual.
            </div>
          </Panel>
        </div>
      </div>

      <Panel title="Batas kejujuran data ini" sub="Supaya tidak dipakai melebihi kemampuannya">
        <ul className="space-y-1.5 text-[11px] leading-relaxed text-mute">
          <li>· File ekspor berisi 148 pesanan 16 Sep – 12 Des 2026. Kunjungan/impresi per video hanya terbaca untuk 14 video dari screenshot.</li>
          <li>· “Sudah dibayar” = komisi cair. “Dalam proses” dan “AwaitingPayment” bisa berubah menjadi lunas atau batal.</li>
          <li>· Struk screenshot menunjukkan 267 video, tapi hanya segelintir yang punya GMV. Tidak semua video bisa dipetakan ke satu produk.</li>
          <li>· Angka di halaman ini <b>menggantikan</b> benchmark kategori untuk pengambilan keputusan, tapi tidak mengubah riwayat pesanan.</li>
        </ul>
      </Panel>
    </div>
  )
}
