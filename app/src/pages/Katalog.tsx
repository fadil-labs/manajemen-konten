import { useMemo, useState } from 'react'
import { katalog, katalogUrutKomisi, statistikKatalog, temuanKatalog } from '../data/katalog'
import { kandidat } from '../data/kandidat'
import { promptUntuk } from '../data/prompts'
import { nf, rp, rpShort } from '../lib/format'
import { linkCari, linkProduk, produkRiilUntukKatalog } from '../data/tiktokRiil'
import { Alert, Badge, Bar, Panel, Td, Th } from '../components/ui'

type Urut = 'komisi' | 'nominal' | 'harga'

export default function Katalog() {
  const [urut, setUrut] = useState<Urut>('komisi')
  const [cari, setCari] = useState('')
  const [hanyaBukti, setHanyaBukti] = useState(false)
  // link afiliasi milik pengguna, disimpan lokal. Kalau diisi, link inilah yang
  // dibuka — lebih akurat daripada link pencarian.
  const [linkAf, setLinkAf] = useState<Record<string, string>>(() => {
    try {
      return JSON.parse(localStorage.getItem('kontenops.linkaf.v1') ?? '{}') as Record<string, string>
    } catch {
      return {}
    }
  })
  const simpanLink = (no: number, v: string) => {
    const baru = { ...linkAf, [String(no)]: v.trim() }
    setLinkAf(baru)
    try {
      localStorage.setItem('kontenops.linkaf.v1', JSON.stringify(baru))
    } catch {
      /* kuota penuh — abaikan, link tetap dipakai di sesi ini */
    }
  }
  const s = statistikKatalog()

  const baris = useMemo(() => {
    let d = katalog.filter(
      (k) => k.nama.toLowerCase().includes(cari.toLowerCase()) || k.brand.toLowerCase().includes(cari.toLowerCase()),
    )
    if (hanyaBukti) d = d.filter((k) => k.kandidat)
    const salin = [...d]
    if (urut === 'komisi') salin.sort((a, b) => b.komisiPct - a.komisiPct)
    if (urut === 'nominal') salin.sort((a, b) => b.komisi - a.komisi)
    if (urut === 'harga') salin.sort((a, b) => b.harga - a.harga)
    return salin
  }, [urut, cari, hanyaBukti])

  const maksKomisi = Math.max(...katalog.map((k) => k.komisi), 1)

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-end gap-3">
        <div>
          <h1 className="text-[22px] font-semibold tracking-tight">Katalog & Tarif Riil</h1>
          <p className="mt-0.5 text-[12.5px] text-mute">
            20 produk dari screenshot “Produk show” · 929 pendapatan · 614 produk berkomisi
          </p>
        </div>
        <div className="ml-auto flex flex-wrap gap-2">
          <Badge tone="ok">tarif tercatat, bukan benchmark</Badge>
          <Badge tone="info">diperbarui 12 Des 2026</Badge>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
        {[
          { l: 'Tarif median', v: `${s.median}%`, s: `rata-rata ${s.rata}%`, t: 'brand' },
          { l: 'Tarif tertinggi', v: `${s.tertinggi.komisiPct}%`, s: s.tertinggi.nama.slice(0, 26), t: 'brand-2' },
          { l: 'Komisi nominal terbesar', v: rpShort(s.nominal.komisi).replace('Rp ', ''), s: s.nominal.nama.slice(0, 28), t: 'brand' },
          { l: 'Di bawah 5%', v: `${s.n - s.diatas5}`, s: `dari ${s.n} produk`, t: 'amber' },
        ].map((x) => (
          <div key={x.l} className="panel p-3.5">
            <div className="label">{x.l}</div>
            <div
              className={`num mt-1.5 text-[20px] font-bold ${
                x.t === 'amber' ? 'text-amber' : x.t === 'brand-2' ? 'text-brand-2' : 'text-brand'
              }`}
            >
              {x.v}
            </div>
            <div className="mt-0.5 truncate text-[10.5px] text-mute2">{x.s}</div>
          </div>
        ))}
      </div>

      <div className="grid gap-4 xl:grid-cols-[1.5fr_1fr]">
        <Panel
          title="20 produk, tarif apa adanya"
          sub="Komisi % = estimasi komisi ÷ harga, dihitung dari angka di layar"
          right={
            <div className="flex gap-1 rounded-lg border border-white/[0.08] bg-ink-900/70 p-1">
              {(
                [
                  ['komisi', '%'],
                  ['nominal', 'Rp'],
                  ['harga', 'harga'],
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
          <div className="flex flex-wrap gap-2 px-4 pb-2 pt-3">
            <input
              className="input !w-[190px] !py-1.5 !text-[11.5px]"
              placeholder="Cari produk / brand"
              value={cari}
              onChange={(e) => setCari(e.target.value)}
            />
            <button
              className={`rounded-lg border px-2.5 py-1.5 text-[10.5px] font-semibold transition ${
                hanyaBukti ? 'border-brand/40 bg-brand/[0.09] text-brand' : 'border-white/10 text-mute'
              }`}
              onClick={() => setHanyaBukti((v) => !v)}
            >
              Hanya yang punya riwayat konten
            </button>
          </div>
          <div className="scroll-x">
            <table className="w-full min-w-[820px]">
              <thead>
                <tr>
                  <Th>Produk</Th>
                  <Th right>Harga</Th>
                  <Th right>Komisi</Th>
                  <Th right>Tarif</Th>
                  <Th>Bukti riil</Th>
                  <Th>Link produk</Th>
                </tr>
              </thead>
              <tbody>
                {baris.map((k) => (
                  <tr key={k.no} className="hover:bg-white/[0.02]">
                    <Td>
                      <div className="flex items-center gap-2">
                        <span className="num grid h-5 w-5 shrink-0 place-items-center rounded bg-ink-700 text-[9.5px] text-mute">
                          {k.no}
                        </span>
                        <div className="min-w-0">
                          <div className="max-w-[240px] truncate text-[12px] font-medium">{k.nama}</div>
                          <div className="text-[10px] text-mute2">
                            {k.brand} · {k.kategori}
                          </div>
                        </div>
                      </div>
                    </Td>
                    <Td right className="!font-normal">{rpShort(k.harga)}</Td>
                    <Td right>
                      <div className="num text-[12px] font-bold text-brand">{rp(k.komisi)}</div>
                      <div className="mt-0.5 ml-auto w-[54px]">
                        <Bar value={k.komisi} max={maksKomisi} tone="brand" />
                      </div>
                    </Td>
                    <Td right>
                      <span
                        className={`rounded-md px-1.5 py-0.5 text-[10.5px] font-bold ${
                          k.komisiPct >= 10
                            ? 'bg-brand/12 text-brand'
                            : k.komisiPct >= 5
                              ? 'bg-brand-2/12 text-brand-2'
                              : 'bg-rose/12 text-rose'
                        }`}
                      >
                        {k.komisiPct}%
                      </span>
                    </Td>
                    <Td>
                      {(() => {
                        const riil = produkRiilUntukKatalog(k.no)
                        if (riil && riil.komisi > 0) {
                          return (
                            <div>
                              <Badge tone="ok">pernah cair</Badge>
                              <div className="num mt-0.5 text-[9.5px] text-brand">{rp(riil.komisi)}</div>
                            </div>
                          )
                        }
                        if (riil) {
                          return (
                            <div>
                              <Badge tone="warn">0 komisi</Badge>
                              <div className="num mt-0.5 text-[9.5px] text-mute2">
                                GMV {rpShort(riil.gmv)}
                              </div>
                            </div>
                          )
                        }
                        return (
                          <div className="flex items-center gap-1">
                            <span className="text-[10px] text-mute2">belum</span>
                            {k.kandidat && <Badge tone="mute">ada prompt</Badge>}
                          </div>
                        )
                      })()}
                    </Td>
                    <Td>
                      {(() => {
                        const riil = produkRiilUntukKatalog(k.no)
                        const manual = linkAf[String(k.no)]
                        const tujuan = manual || (riil ? linkProduk(riil) : linkCari(`${k.nama} ${k.brand}`))
                        return (
                          <div className="flex min-w-[150px] flex-col gap-1">
                            <div className="flex items-center gap-1.5">
                              <a
                                href={tujuan}
                                target="_blank"
                                rel="noreferrer"
                                className={`inline-flex items-center gap-1 rounded-md border px-1.5 py-0.5 text-[9.5px] font-semibold transition ${
                                  manual
                                    ? 'border-brand/35 bg-brand/[0.09] text-brand'
                                    : 'border-white/10 text-brand-2 hover:border-brand/30 hover:text-brand'
                                }`}
                                title={manual ? 'Link afiliasi Anda' : 'Buka pencarian produk di TikTok'}
                              >
                                {manual ? 'link afiliasi ↗' : 'buka produk ↗'}
                              </a>
                              {riil && (
                                <a
                                  href={linkProduk(riil)}
                                  target="_blank"
                                  rel="noreferrer"
                                  className="text-[9.5px] text-mute2 underline decoration-dotted underline-offset-2 hover:text-slate-200"
                                  title={`Cari produk riil yang cocok: ${riil.nama}`}
                                >
                                  produk riil
                                </a>
                              )}
                            </div>
                            <input
                              className="input !px-1.5 !py-0.5 !text-[9.5px]"
                              placeholder="tempel link afiliasi…"
                              defaultValue={manual ?? ''}
                              onBlur={(e) => {
                                if (e.target.value.trim() !== (manual ?? '')) simpanLink(k.no, e.target.value)
                              }}
                            />
                          </div>
                        )
                      })()}
                    </Td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="border-t border-white/[0.06] px-4 py-2.5 text-[10.5px] leading-relaxed text-mute2">
            {baris.length} dari {katalog.length} produk · {s.diatas10} produk tarifnya ≥10% ·{' '}
            {katalog.filter((k) => k.perkiraan).length} angka ditandai perkiraan karena terbaca sebagian
          </div>
        </Panel>

        <div className="space-y-4">
          <Panel title="Perbaikan riset" sub="Yang berubah setelah tarif riil terbaca">
            <div className="space-y-2">
              {temuanKatalog.map((t) => (
                <Alert key={t.judul} icon={t.nada === 'bad' ? '⚠' : t.nada === 'warn' ? '!' : '✓'} tone={t.nada} title={t.judul}>
                  {t.isi}
                </Alert>
              ))}
            </div>
          </Panel>

          <Panel title="Top 5 tarif" sub="Diurutkan dari 20 produk">
            <div className="space-y-2.5">
              {[...katalogUrutKomisi]
                .reverse()
                .slice(0, 5)
                .map((k, i) => (
                  <div key={k.no}>
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="min-w-0 flex-1 truncate text-[11.5px]">
                        <span className="num mr-1.5 text-[10px] text-mute2">{i + 1}</span>
                        {k.nama}
                      </span>
                      <span className="num text-[11.5px] font-bold text-brand">{k.komisiPct}%</span>
                    </div>
                    <div className="mt-1 h-[4px] overflow-hidden rounded-full bg-ink-700">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-brand-2 to-brand"
                        style={{ width: `${(k.komisiPct / s.tertinggi.komisiPct) * 100}%` }}
                      />
                    </div>
                  </div>
                ))}
            </div>
          </Panel>

          <Panel title="Lolos kriteria lama" sub="Komisi ≥5% dan harga >Rp 700 rb">
            <div className="flex items-baseline gap-2">
              <span className="num text-[24px] font-bold text-brand">{s.lolosKriteria.length}</span>
              <span className="text-[11.5px] text-mute">dari {s.n} produk</span>
            </div>
            <p className="mt-1.5 text-[11px] leading-relaxed text-mute">
              Syarat harga di riset awal membuang produk terbaik seperti Pandagoma (15,37%, Rp 308.650). Kalau targetnya
              nominal komisi, syarat harga sebaiknya turun ke ±Rp 300 rb.
            </p>
            <div className="mt-2.5 grid grid-cols-2 gap-2">
              <div className="rounded-lg border border-white/[0.06] bg-ink-950/40 px-2.5 py-2">
                <div className="text-[10px] uppercase text-mute2">Punya prompt</div>
                <div className="num mt-0.5 text-[13px] font-bold text-brand">
                  {katalog.filter((k) => k.kandidat && promptUntuk(k.kandidat).length > 0).length}
                </div>
              </div>
              <div className="rounded-lg border border-white/[0.06] bg-ink-950/40 px-2.5 py-2">
                <div className="text-[10px] uppercase text-mute2">Belum jadi kandidat</div>
                <div className="num mt-0.5 text-[13px] font-bold text-amber">
                  {katalog.filter((k) => !k.kandidat).length}
                </div>
              </div>
            </div>
          </Panel>

          <Panel title="Cara membaca halaman ini" sub="Batas kejujuran data">
            <p className="text-[11px] leading-relaxed text-mute">
              Tarif berasal dari kolom “Estimasi Komisi” di layar produk Anda. Angka ini bisa berubah kapan saja oleh
              seller, dan tidak memperhitungkan refund. {kandidat.length} kandidat riset lama tetap disimpan — tapi
              tarif di halaman itu masih benchmark, bukan angka layar.
            </p>
            <p className="mt-2 text-[10.5px] leading-relaxed text-mute2">
              Total harga 20 produk = {nf(s.totalHarga / 1_000_000)} jt, total komisi bila semuanya terjual sekali ={' '}
              {rp(s.totalKomisi)} (blended {s.blendedPct}%).
            </p>
          </Panel>
        </div>
      </div>
    </div>
  )
}
