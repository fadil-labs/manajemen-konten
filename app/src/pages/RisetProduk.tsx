import { useMemo, useState } from 'react'
import { kandidatBerskor, type Pesaing } from '../data/kandidat'
import { rp, rpShort } from '../lib/format'
import { Badge, Panel, Td, Th } from '../components/ui'
import { promptUntuk } from '../data/prompts'

const pesaingTone: Record<Pesaing, 'ok' | 'warn' | 'bad'> = { sedikit: 'ok', sedang: 'warn', banyak: 'bad' }

export default function RisetProduk({ onStudio }: { onStudio: (sku: string) => void }) {
  const [minKomisi, setMinKomisi] = useState(5)
  const [minHarga, setMinHarga] = useState(700000)
  const [maksPesaing, setMaksPesaing] = useState<'semua' | 'sedang' | 'sedikit'>('semua')
  const [sort, setSort] = useState<'skor' | 'komisi' | 'harga'>('skor')

  const hasil = useMemo(() => {
    const urutPesaing: Record<Pesaing, number> = { sedikit: 0, sedang: 1, banyak: 2 }
    const batas = maksPesaing === 'semua' ? 2 : maksPesaing === 'sedang' ? 1 : 0
    return kandidatBerskor
      .filter((k) => k.komisiPct >= minKomisi && k.harga >= minHarga && urutPesaing[k.pesaing] <= batas)
      .sort((a, b) =>
        sort === 'skor' ? b.skor - a.skor : sort === 'komisi' ? b.komisiRp - a.komisiRp : b.harga - a.harga,
      )
  }, [minKomisi, minHarga, maksPesaing, sort])

  const totalKomisi = hasil.reduce((s, k) => s + k.komisiRp, 0)
  const lolosSemua = kandidatBerskor.filter((k) => k.lolosKriteria && k.margin > 0).length

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-end gap-3">
        <div>
          <h1 className="text-[22px] font-semibold tracking-tight">Riset Produk</h1>
          <p className="mt-0.5 text-[12.5px] text-mute">
            Kriteria Anda: komisi ≥5% · harga &gt; Rp 700 rb · pesaing sedikit · seller sedang beriklan
          </p>
        </div>
        <div className="ml-auto flex items-center gap-2">
          <Badge tone="bad">⚠ komisi = benchmark kategori</Badge>
        </div>
      </div>

      {/* filter */}
      <Panel pad>
        <div className="grid gap-4 md:grid-cols-4">
          <label className="block">
            <div className="label mb-1.5">Komisi minimal</div>
            <div className="flex items-center gap-2">
              <input
                type="range"
                min={2}
                max={15}
                step={0.5}
                value={minKomisi}
                onChange={(e) => setMinKomisi(parseFloat(e.target.value))}
                className="h-1 w-full accent-[#34e0a1]"
              />
              <span className="num w-10 shrink-0 text-right text-[12.5px] font-bold text-brand">{minKomisi}%</span>
            </div>
          </label>
          <label className="block">
            <div className="label mb-1.5">Harga minimal</div>
            <select
              className="input"
              value={minHarga}
              onChange={(e) => setMinHarga(parseInt(e.target.value))}
            >
              {[500000, 700000, 1000000, 1500000, 2000000].map((v) => (
                <option key={v} value={v}>
                  {rp(v)}
                </option>
              ))}
            </select>
          </label>
          <label className="block">
            <div className="label mb-1.5">Tingkat pesaing</div>
            <select
              className="input"
              value={maksPesaing}
              onChange={(e) => setMaksPesaing(e.target.value as typeof maksPesaing)}
            >
              <option value="semua">Semua tingkat</option>
              <option value="sedang">Maks sedang</option>
              <option value="sedikit">Hanya sedikit</option>
            </select>
          </label>
          <label className="block">
            <div className="label mb-1.5">Urutkan</div>
            <select className="input" value={sort} onChange={(e) => setSort(e.target.value as typeof sort)}>
              <option value="skor">Skor peluang</option>
              <option value="komisi">Nilai komisi (Rp)</option>
              <option value="harga">Harga tertinggi</option>
            </select>
          </label>
        </div>
        <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-white/[0.06] pt-3 text-[11.5px]">
          <span className="text-mute">
            <span className="num font-bold text-slate-100">{hasil.length}</span> kandidat cocok
          </span>
          <span className="text-mute2">·</span>
          <span className="text-mute">
            Potensi komisi gabungan <span className="num font-semibold text-brand">{rpShort(totalKomisi)}</span>
          </span>
          <span className="text-mute2">·</span>
          <span className="text-mute">
            Lolos semua kriteria + margin positif: <span className="num font-semibold text-brand">{lolosSemua}</span>
          </span>
        </div>
      </Panel>

      {/* tabel */}
      <Panel pad={false} title="Kandidat produk" sub="Skor 0–100 = 44% nilai komisi · 22% sedikit pesaing · 24% seller beriklan · 10% harga">
        <div className="scroll-x">
          <table className="w-full min-w-[900px]">
            <thead>
              <tr>
                <Th>#</Th>
                <Th>Produk</Th>
                <Th right>Harga</Th>
                <Th right>Komisi</Th>
                <Th right>Komisi/order</Th>
                <Th>Pesaing</Th>
                <Th>Iklan</Th>
                <Th right>Margin</Th>
                <Th right>Skor</Th>
                <Th>Aksi</Th>
              </tr>
            </thead>
            <tbody>
              {hasil.map((k, i) => {
                const p = promptUntuk(k.id)
                return (
                  <tr key={k.id} className="group transition-colors hover:bg-white/[0.022]">
                    <Td className="!w-8 !text-[11px] text-mute2">{i + 1}</Td>
                    <Td>
                      <div className="flex items-center gap-2">
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5">
                            <span className="truncate text-[12.5px] font-medium">{k.nama}</span>
                            {k.terbukti && <Badge tone="info">terbukti</Badge>}
                          </div>
                          <div className="mt-0.5 text-[10.5px] text-mute2">
                            {k.kategori} · {k.catatan.length > 62 ? k.catatan.slice(0, 62) + '…' : k.catatan}
                          </div>
                        </div>
                      </div>
                    </Td>
                    <Td right>{rpShort(k.harga)}</Td>
                    <Td right className={k.komisiPct < 5 ? '!text-rose' : ''}>
                      {k.komisiPct}%
                    </Td>
                    <Td right className="!text-brand">{rp(k.komisiRp)}</Td>
                    <Td>
                      <Badge tone={pesaingTone[k.pesaing]}>{k.pesaing}</Badge>
                    </Td>
                    <Td>
                      {k.iklan === 'tinggi' ? (
                        <Badge tone="ok">tinggi</Badge>
                      ) : k.iklan === 'sedang' ? (
                        <Badge tone="warn">sedang</Badge>
                      ) : (
                        <Badge tone="mute">rendah</Badge>
                      )}
                    </Td>
                    <Td right className={k.margin <= 0 ? '!text-rose' : '!text-mute'}>
                      {rpShort(k.margin)}
                    </Td>
                    <Td right>
                      <div className="flex items-center justify-end gap-2">
                        <div className="h-[5px] w-12 overflow-hidden rounded-full bg-ink-700">
                          <div
                            className={`h-full rounded-full ${
                              k.skor >= 80
                                ? 'bg-gradient-to-r from-brand-2 to-brand'
                                : k.skor >= 55
                                  ? 'bg-gradient-to-r from-amber to-brand'
                                  : 'bg-rose/70'
                            }`}
                            style={{ width: `${k.skor}%` }}
                          />
                        </div>
                        <span className="num w-6 text-[12px] font-bold">{k.skor}</span>
                      </div>
                    </Td>
                    <Td>
                      <button
                        className={`btn !px-2 !py-1 !text-[10.5px] ${p.length ? '' : 'opacity-40'}`}
                        disabled={!p.length}
                        onClick={() => onStudio(k.id)}
                      >
                        {p.length ? `Prompt ${p.length}` : 'Belum ada'}
                      </button>
                    </Td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
        {hasil.length === 0 && (
          <div className="px-4 py-10 text-center text-[12.5px] text-mute">
            Tidak ada kandidat dengan kombinasi ini. Coba turunkan komisi minimal atau longgarkan pesaing.
          </div>
        )}
      </Panel>

      {/* penjelasan metode */}
      <div className="grid gap-4 md:grid-cols-3">
        <Panel title="Bagaimana daftar ini dibuat" sub="Transparan — bisa Anda audit">
          <ul className="space-y-2 text-[11.5px] leading-relaxed text-mute">
            <li>
              <span className="font-semibold text-slate-200">1. Basis:</span> produk yang sudah terbukti menghasilkan di akun Anda
              (lampiran GMV) + kategori yang sudah Anda punya kontennya (TV, kasur, kursi, dapur, lemari).
            </li>
            <li>
              <span className="font-semibold text-slate-200">2. Komisi:</span> benchmark kategori — Elektronik 3–8%,
              Home &amp; Living 8–15%. <span className="text-rose">Bukan angka resmi per produk.</span>
            </li>
            <li>
              <span className="font-semibold text-slate-200">3. Pesaing &amp; iklan:</span> penilaian kualitatif dari pola
              konten yang ada di FYP, bukan angka terukur.
            </li>
          </ul>
        </Panel>
        <Panel title="Cara verifikasi 3 menit" sub="Sebelum memproduksi konten">
          <ol className="space-y-2 text-[11.5px] leading-relaxed text-mute">
            <li>1. Buka TikTok → cari nama produk.</li>
            <li>2. Di halaman produk, lihat <span className="font-semibold text-slate-200">Komisi</span> — catat persentasenya.</li>
            <li>3. Gulir hasil pencarian video — hitung berapa kreator mempromosikannya (pesaing).</li>
            <li>4. Perhatikan label <span className="font-semibold text-slate-200">"Iklan"</span> — muncul di banyak video? berarti seller sedang beriklan.</li>
            <li>5. Ganti angka di panel ini bila berbeda.</li>
          </ol>
        </Panel>
        <Panel title="Aturan main yang saya sarankan" sub="Supaya riset ini tidak jadi jebakan">
          <ul className="space-y-2 text-[11.5px] leading-relaxed text-mute">
            <li>
              <span className="text-brand">✓</span> Pilih maksimal <span className="font-semibold text-slate-200">3 produk baru per minggu</span> —
              jangan 17 sekaligus.
            </li>
            <li>
              <span className="text-brand">✓</span> Uji 2 konten per produk. Kalau tidak ada klik dalam 7 hari, hentikan.
            </li>
            <li>
              <span className="text-amber">⚠</span> Komisi 12% × Rp 1,35 jt = Rp 162 rb — tetapi kalau tidak ada yang
              membeli, nilainya nol.
            </li>
            <li>
              <span className="text-rose">✕</span> Jangan kejar komisi tertinggi saja. Produk Rp 5,2 jt dengan komisi 5,5%
              memberi Rp 286 rb — <span className="font-semibold text-slate-200">lebih besar</span> dari komisi 12% pada produk Rp 1,35 jt.
            </li>
          </ul>
        </Panel>
      </div>

      <p className="text-[10.5px] leading-relaxed text-mute2">
        Catatan: kolom "Pesaing" dan "Iklan" adalah penilaian indikatif. TikTok tidak menyediakan data jumlah kreator
        pesaing atau belanja iklan seller — jadi kedua kolom ini harus diperbarui manual saat Anda mengecek produk.
      </p>
    </div>
  )
}
