import { useMemo, useState } from 'react'
import { totalKonten } from '../data/seed'
import { useData } from '../lib/data'
import { nf, rp, rpShort } from '../lib/format'
import { Badge, Panel, Td, Th } from '../components/ui'
import { promptVideo } from '../data/prompts'

interface Baris {
  judul: string
  akun: string
  suka: number
  komentar: number
  tayangan: number | null
  status: 'juara' | 'duplikat' | 'mati' | 'normal'
}

const kontenLokal: Baris[] = [
  { judul: 'Kasur Busa Inoac D23 120×200 Garansi 10 Tahun', akun: 'FADILMUSIKENJOY', suka: 848, komentar: 3, tayangan: null, status: 'juara' },
  { judul: 'SOSEKI Transparan Soy Milk Maker 1.0L', akun: 'FADILBINMADISA', suka: 362, komentar: 3, tayangan: 18300, status: 'normal' },
  { judul: 'PACHE Bracket Standing TV 32–75"', akun: 'wmwtshirt', suka: 265, komentar: 0, tayangan: null, status: 'normal' },
  { judul: '[BISA PayLater & COD] Kasur Pagar Mosswood S1 20cm', akun: 'AMIRACAN2025', suka: 251, komentar: 2, tayangan: null, status: 'normal' },
  { judul: 'Xiaomi TV A Pro 43 QLED', akun: 'FADILTIKTOKERS26', suka: 235, komentar: 0, tayangan: null, status: 'normal' },
  { judul: 'HITCH VIO Wet & Dry Vacuum Blower', akun: 'FADHIEL2009', suka: 201, komentar: 2, tayangan: null, status: 'normal' },
  { judul: 'SOSEKI Soy Milk Maker 0.6–1.0L', akun: 'FADILBINMADISA', suka: 133, komentar: 0, tayangan: null, status: 'duplikat' },
  { judul: 'JANGAN LEWATKAN PROMO GUNUNG 12.12', akun: 'AMIRACAN2025', suka: 93, komentar: 0, tayangan: null, status: 'normal' },
  { judul: 'Samsung Mesin Cuci WABOH42 Top Load 8kg', akun: 'FADILBINMADISA', suka: 28, komentar: 0, tayangan: 123000, status: 'mati' },
  { judul: 'Kasur Lantai Busa Mixta Top Tunggal', akun: 'FADILMUSIKENJOY', suka: 5, komentar: 0, tayangan: null, status: 'mati' },
]

export default function Konten() {
  const [q, setQ] = useState('')
  const [filter, setFilter] = useState<'semua' | Baris['status']>('semua')
  const { konten: dariDb, gmv: gmvProduk, status } = useData()
  const mcuci = gmvProduk.find((p) => p.sku === 'CUCI-SS-WABOH42') ?? gmvProduk.find((p) => p.gmv === 0) ?? { nama: 'Samsung Mesin Cuci WABOH42 8kg', sku: 'CUCI-SS-WABOH42', brand: 'Samsung', tayangan: 123000, gmv: 0, unit: 0, komisiPct: 4, biayaProduksi: 720000, pctTayangan: 82, pctGmv: 0 }

  const konten: Baris[] = dariDb.length
    ? dariDb.map((k) => ({
        judul: k.judul,
        akun: k.akun,
        suka: k.suka,
        komentar: k.komentar,
        tayangan: k.tayangan,
        status: k.status,
      }))
    : kontenLokal

  const hasil = useMemo(
    () =>
      konten
        .filter((k) => k.judul.toLowerCase().includes(q.toLowerCase()) || k.akun.toLowerCase().includes(q.toLowerCase()))
        .filter((k) => filter === 'semua' || k.status === filter),
    [q, filter, konten],
  )

  const totalSuka = konten.reduce((s, k) => s + k.suka, 0)
  const totalKomentar = konten.reduce((s, k) => s + k.komentar, 0)
  const rasio = totalSuka / Math.max(1, totalKomentar)

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-end gap-3">
        <div>
          <h1 className="text-[22px] font-semibold tracking-tight">Arsip Konten</h1>
          <p className="mt-0.5 text-[12.5px] text-mute">
            {nf(totalKonten)} konten · 12 akun ·{' '}
            <span className={status === 'siap' ? 'text-brand' : 'text-mute2'}>
              {status === 'siap' ? 'arsip tersambung database' : 'sampel halaman pertama'}
            </span>
          </p>
        </div>
        <div className="ml-auto flex gap-2">
          <input className="input !w-52" placeholder="Cari judul / akun" value={q} onChange={(e) => setQ(e.target.value)} />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
        <div className="panel p-3.5">
          <div className="label">Total sampel suka</div>
          <div className="num mt-1.5 text-[20px] font-bold">{nf(totalSuka)}</div>
          <div className="text-[10.5px] text-mute2">{konten.length} konten terarsip</div>
        </div>
        <div className="panel p-3.5">
          <div className="label">Total komentar</div>
          <div className="num mt-1.5 text-[20px] font-bold text-rose">{totalKomentar}</div>
          <div className="text-[10.5px] text-mute2">rasio 1 : {Math.round(rasio)} suka</div>
        </div>
        <div className="panel p-3.5">
          <div className="label">Konten komentar 0</div>
          <div className="num mt-1.5 text-[20px] font-bold text-amber">10</div>
          <div className="text-[10.5px] text-mute2">tidak ada CTA pemicu tanya</div>
        </div>
        <div className="panel p-3.5">
          <div className="label">Prompt siap pakai</div>
          <div className="num mt-1.5 text-[20px] font-bold text-brand">{promptVideo.length}</div>
          <div className="text-[10.5px] text-mute2">10s &amp; 15s di Studio Video</div>
        </div>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {(['semua', 'juara', 'duplikat', 'mati', 'normal'] as const).map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`rounded-lg border px-2.5 py-1.5 text-[11px] font-semibold capitalize transition ${
              filter === f ? 'border-brand/40 bg-brand/[0.09] text-brand' : 'border-white/10 text-mute hover:text-slate-200'
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      <Panel pad={false}>
        <div className="scroll-x">
          <table className="w-full min-w-[640px]">
            <thead>
              <tr>
                <Th>Konten</Th>
                <Th right>Suka</Th>
                <Th right>Komentar</Th>
                <Th right>Tayangan</Th>
                <Th>Penilaian</Th>
              </tr>
            </thead>
            <tbody>
              {hasil.map((k, i) => (
                <tr key={i} className="hover:bg-white/[0.02]">
                  <Td>
                    <div className="flex items-center gap-2">
                      <span className="grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-ink-700 text-[10px]">▶</span>
                      <div className="min-w-0">
                        <div className="truncate text-[12.3px] font-medium">{k.judul}</div>
                        <div className="text-[10px] text-mute2">{k.akun}</div>
                      </div>
                    </div>
                  </Td>
                  <Td right>{nf(k.suka)}</Td>
                  <Td right className={k.komentar === 0 ? '!text-rose' : ''}>
                    {k.komentar}
                  </Td>
                  <Td right className="!font-normal !text-mute">
                    {k.tayangan ? nf(k.tayangan) : '—'}
                  </Td>
                  <Td>
                    {k.status === 'juara' && <Badge tone="ok">juara suka</Badge>}
                    {k.status === 'duplikat' && <Badge tone="warn">duplikat</Badge>}
                    {k.status === 'mati' && <Badge tone="bad">tayangan tanpa hasil</Badge>}
                    {k.status === 'normal' && <Badge tone="mute">normal</Badge>}
                  </Td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Panel>

      <div className="grid gap-4 md:grid-cols-2">
        <Panel title="Pelajaran dari arsip" sub="Yang bisa langsung dipakai">
          <ul className="space-y-2 text-[11.5px] leading-relaxed text-mute">
            <li>
              <span className="text-brand">✓</span> Konten <span className="font-semibold text-slate-200">"JANGAN SALAH BELI…"</span>{' '}
              menembus 9,8K tayangan dalam 6 jam — format peringatan bekerja, replikasi.
            </li>
            <li>
              <span className="text-rose">✕</span> Judul spesifikasi panjang (contoh: "Samsung Mesin Cuci WABOH42SWSE Deskipri produk…")
              terpotong di tampilan — value proposition tidak pernah terbaca.
            </li>
            <li>
              <span className="text-amber">⚠</span> 8 dari 10 konten teratas adalah produk &amp; judul yang sama → duplikasi lintas akun.
            </li>
            <li>
              <span className="text-mute">·</span> Suka tinggi (848) tidak berbanding dengan pendapatan — Kasur Inoac juara suka,
              tetapi komisi 10% × Rp 985 rb dengan pesaing padat.
            </li>
          </ul>
        </Panel>

        <Panel title="Produk dengan bukti pendapatan" sub="Prioritaskan ini">
          <div className="space-y-1.5">
            {gmvProduk.map((p) => (
              <div key={p.sku} className="flex items-center gap-2 rounded-lg border border-white/[0.05] px-2.5 py-2">
                <div className="min-w-0 flex-1">
                  <div className="truncate text-[11.5px] font-medium">{p.nama}</div>
                  <div className="text-[10px] text-mute2">
                    {nf(p.tayangan)} tayangan · {p.unit} unit
                  </div>
                </div>
                <div className={`num text-[11.5px] font-bold ${p.gmv === 0 ? 'text-rose' : 'text-brand'}`}>
                  {p.gmv === 0 ? 'Rp 0' : rpShort(p.gmv)}
                </div>
                <span className="num text-[10px] text-mute2">{p.komisiPct}%</span>
              </div>
            ))}
          </div>
          <p className="mt-2 text-[10.5px] leading-relaxed text-mute2">
            Mesin cuci: {nf(mcuci.tayangan)} tayangan → {rp(0)}. Biaya produksi estimasi {rpShort(mcuci.biayaProduksi)} = kerugian.
          </p>
        </Panel>
      </div>
    </div>
  )
}
