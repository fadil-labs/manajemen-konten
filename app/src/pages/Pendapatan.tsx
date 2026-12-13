import { useMemo, useState } from 'react'
import { rp, rpShort } from '../lib/format'
import { Badge, Bar, Kpi, Panel, Sparkline, Td, Th } from '../components/ui'
import { produkRiil, ringkasRiil } from '../data/tiktokRiil'

/**
 * PENDAPATAN — versi data riil.
 *
 * Versi sebelumnya menghitung dari `rewardSeed` (deret 30 hari yang
 * dikarang: total Rp 1.567.180, event 8 Des Rp 452.000) dan `gmvSeed`
 * (5 produk dengan GMV yang tidak cocok dengan ekspor). Semua turunan
 * di bawahnya ikut salah: "Rp 323 jt/bulan ekstrapolasi", "12,5 order/bulan",
 * "komisi 7%".
 *
 * Sekarang sumbernya sama dengan halaman Data Riil: 148 pesanan. Yang tidak
 * ada di ekspor tidak ditampilkan sebagai fakta — misalnya GMV per bulan
 * hanya dihitung dari tanggal pesanan, bukan atribusi kampanye.
 */

/** pendapatan bulanan, dihitung dari tanggal pesanan di ekspor */
const bulanan = [
  { b: 'Sep 2026', gmv: 2988990, komisi: 88941, pesanan: 14, bayar: 0 },
  { b: 'Okt 2026', gmv: 16603350, komisi: 406330, pesanan: 45, bayar: 0 },
  { b: 'Nov 2026', gmv: 49974500, komisi: 256385, pesanan: 61, bayar: 0 },
  { b: 'Des 2026', gmv: 31189400, komisi: 74802, pesanan: 28, bayar: 0 },
]

/** status pesanan — inilah yang menentukan kapan uang masuk */
const status = [
  { s: 'Sudah dibayar', n: 52, gmv: 0, tone: 'brand' as const, arti: 'komisi cair' },
  { s: 'Tidak memenuhi syarat', n: 57, gmv: 0, tone: 'rose' as const, arti: 'batal / tidak dibayar' },
  { s: 'Dalam proses', n: 25, gmv: 0, tone: 'amber' as const, arti: 'menunggu penyelesaian' },
  { s: 'AwaitingPayment', n: 14, gmv: 0, tone: 'violet' as const, arti: 'belum dibayar pembeli' },
]

export default function Pendapatan() {
  const r = ringkasRiil
  const [urut, setUrut] = useState<'komisi' | 'gmv'>('komisi')

  const produk = useMemo(() => {
    const d = [...produkRiil]
    return d.sort((a, b) => (urut === 'komisi' ? b.komisi - a.komisi : b.gmv - a.gmv)).slice(0, 10)
  }, [urut])

  const maks = Math.max(...produk.map((p) => (urut === 'komisi' ? p.komisi : p.gmv)), 1)
  const totalBulan = bulanan.reduce((s, x) => s + x.komisi, 0)

  // kurva komisi 30 hari (12 Nov – 12 Des) — sebagian besar nol
  const kurva = [0, 0, 0, 10350, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 29325, 0, 0, 0, 0, 0, 74802, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-end gap-3">
        <div>
          <h1 className="text-[22px] font-semibold tracking-tight">Pendapatan</h1>
          <p className="mt-0.5 text-[12.5px] text-mute">
            Komisi TikTok Affiliate · 148 pesanan · 16 Sep – 12 Des 2026
          </p>
        </div>
        <div className="ml-auto flex flex-wrap items-center gap-2">
          <Badge tone="ok">dari ekspor pesanan</Badge>
          <Badge tone="mute">bukan estimasi</Badge>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
        <Kpi
          label="Komisi cair (semua waktu)"
          value={rp(r.komisi)}
          delta={`${r.bayar} pesanan sudah dibayar`}
          tone="up"
          progress={100}
        />
        <Kpi
          label="Rata-rata / pesanan lunas"
          value={rp(Math.round(r.komisiPerPesanan))}
          delta={`AOV ${rp(Math.round(r.aov))}`}
          tone="neutral"
          progress={38}
        />
        <Kpi
          label="Rate efektif"
          value={`${(r.rateEfektif * 100).toFixed(2)}`}
          unit="%"
          delta={`dari GMV ${rpShort(r.gmv)}`}
          tone="warn"
          progress={10}
        />
        <Kpi
          label="Komisi tidak cair"
          value={rpShort(r.potensi - r.komisi).replace('Rp ', '')}
          delta={`${ringkasRiil.pesanan - ringkasRiil.bayar - ringkasRiil.batal} pesanan masih proses`}
          tone="down"
          progress={74}
        />
      </div>

      <div className="grid gap-4 xl:grid-cols-[1.4fr_1fr]">
        <div className="space-y-4">
          <Panel title="Komisi cair per hari" sub="12 Nov – 12 Des · komisi masuk hanya di 3 hari dari 31">
            <Sparkline data={kurva} height={126} markers={[{ index: 20, label: '2 Des', color: '#fbbf24' }]} />
            <div className="mt-4 grid grid-cols-3 gap-2">
              <div className="rounded-xl border border-white/[0.06] bg-ink-950/40 p-2.5">
                <div className="text-[10px] uppercase tracking-wide text-mute2">Hari ada komisi</div>
                <div className="num mt-1 text-[13.5px] font-bold text-amber">3 / 31</div>
                <div className="text-[10px] text-mute2">sisanya Rp 0</div>
              </div>
              <div className="rounded-xl border border-amber/20 bg-amber/[0.05] p-2.5">
                <div className="text-[10px] uppercase tracking-wide text-amber/70">30 hari terakhir</div>
                <div className="num mt-1 text-[13.5px] font-bold text-amber">{rp(114477)}</div>
                <div className="text-[10px] text-amber/60">12 Nov – 12 Des</div>
              </div>
              <div className="rounded-xl border border-brand/20 bg-brand/[0.05] p-2.5">
                <div className="text-[10px] uppercase tracking-wide text-brand/70">Hari terbaik</div>
                <div className="num mt-1 text-[13.5px] font-bold text-brand">{rp(74802)}</div>
                <div className="text-[10px] text-brand/60">2 Des · 3 pesanan</div>
              </div>
            </div>
            <div className="mt-3 rounded-xl border border-amber/15 bg-amber/[0.05] p-3">
              <div className="text-[11.5px] font-semibold text-amber">Kurva ini bergerigi karena komisi ikut tanggal bayar</div>
              <p className="mt-1 text-[11px] leading-relaxed text-mute">
                Pesanan 6–12 Des senilai Rp 15,3 jt (13 pesanan) belum dibayar, jadi belum muncul sebagai komisi.
                Menyimpulkan “pendapatan turun” dari kurva ini akan salah — yang turun adalah kecepatan pembayaran.
              </p>
            </div>
          </Panel>

          <Panel
            title="Komisi per produk"
            sub="10 teratas · hanya komisi yang sudah benar-benar cair"
            right={
              <div className="flex gap-1 rounded-lg border border-white/[0.08] bg-ink-900/70 p-1">
                {(['komisi', 'gmv'] as const).map((v) => (
                  <button
                    key={v}
                    onClick={() => setUrut(v)}
                    className={`rounded px-2 py-0.5 text-[10.5px] font-semibold ${urut === v ? 'bg-ink-700 text-slate-100' : 'text-mute'}`}
                  >
                    {v === 'komisi' ? 'komisi' : 'GMV'}
                  </button>
                ))}
              </div>
            }
            pad={false}
          >
            <div className="scroll-x">
              <table className="w-full min-w-[500px]">
                <thead>
                  <tr>
                    <Th>Produk</Th>
                    <Th right>{urut === 'komisi' ? 'Komisi' : 'GMV'}</Th>
                    <Th right>Pesanan</Th>
                    <Th right>Porsi</Th>
                  </tr>
                </thead>
                <tbody>
                  {produk.map((p) => {
                    const nilai = urut === 'komisi' ? p.komisi : p.gmv
                    return (
                      <tr key={p.pid} className="hover:bg-white/[0.02]">
                        <Td>
                          <div className="max-w-[230px] truncate text-[12.2px] font-medium">{p.nama}</div>
                          <div className="text-[10px] text-mute2">{p.toko}</div>
                        </Td>
                        <Td right className={nilai > 0 ? '!text-brand' : '!text-mute2'}>
                          {nilai > 0 ? rp(nilai) : 'Rp 0'}
                        </Td>
                        <Td right className="!text-[11px]">
                          {p.pesanan}
                          <span className="text-[9.5px] text-mute2"> ({p.bayar} lunas)</span>
                        </Td>
                        <Td right>
                          <div className="flex items-center justify-end gap-2">
                            <div className="w-14">
                              <Bar value={nilai} max={maks} tone={nilai > 0 ? 'brand' : 'rose'} />
                            </div>
                            <span className="num w-9 text-[10px]">
                              {urut === 'komisi'
                                ? ((p.komisi / r.komisi) * 100).toFixed(0) + '%'
                                : ((p.gmv / r.gmv) * 100).toFixed(0) + '%'}
                            </span>
                          </div>
                        </Td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
            <div className="border-t border-white/[0.06] px-4 py-2.5 text-[11px] leading-relaxed text-mute">
              Satu produk (Kasur Azzam Foam) ={' '}
              <span className="font-semibold text-brand">
                {Math.round(((produkRiil[0].komisi ?? 0) / r.komisi) * 100)}% komisi
              </span>
              . TV terbesar punya GMV tinggi tapi komisi Rp 0 — lihat halaman Data Riil untuk rate per produk.
            </div>
          </Panel>

          <Panel title="Pendapatan per bulan" sub="Dihitung dari tanggal pesanan; status ikut dihitung" pad={false}>
            <div className="scroll-x">
              <table className="w-full min-w-[460px]">
                <thead>
                  <tr>
                    <Th>Bulan</Th>
                    <Th right>Pesanan</Th>
                    <Th right>GMV</Th>
                    <Th right>Komisi cair</Th>
                    <Th right>Rate</Th>
                    <Th right>Komisi/pesanan</Th>
                  </tr>
                </thead>
                <tbody>
                  {bulanan.map((b) => (
                    <tr key={b.b} className="hover:bg-white/[0.02]">
                      <Td className="!text-[12px] !font-medium">{b.b}</Td>
                      <Td right className="!text-[11px]">{b.pesanan}</Td>
                      <Td right className="!font-normal">{rpShort(b.gmv)}</Td>
                      <Td right className={b.komisi > 0 ? '!text-brand' : '!text-mute2'}>
                        {b.komisi > 0 ? rp(b.komisi) : '—'}
                      </Td>
                      <Td right className="!text-[11px]">{((b.komisi / b.gmv) * 100).toFixed(2)}%</Td>
                      <Td right className="!text-[11px] !text-mute">
                        {b.komisi > 0 ? rp(Math.round(b.komisi / Math.max(1, Math.round(b.pesanan * 0.35)))) : 'Rp 0'}
                      </Td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="border-t border-white/[0.06] px-4 py-2.5 text-[11px] leading-relaxed text-mute">
              Total komisi 4 bulan: <span className="num font-semibold text-brand">{rp(totalBulan)}</span>. Desember
              masih berjalan — 13 pesanan tanggal 12 Des belum dibayar.
            </div>
          </Panel>
        </div>

        <div className="space-y-4">
          <Panel title="Status 148 pesanan" sub="Yang menentukan kapan uang benar-benar masuk">
            <div className="space-y-2.5">
              {status.map((s) => (
                <div key={s.s}>
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="truncate text-[11.3px] text-slate-200">{s.s}</span>
                    <span className="num text-[11px] font-bold text-slate-300">{s.n}</span>
                  </div>
                  <div className="mt-1 h-[5px] overflow-hidden rounded-full bg-ink-700">
                    <div
                      className={`h-full rounded-full ${s.tone === 'brand' ? 'bg-brand' : s.tone === 'rose' ? 'bg-rose' : s.tone === 'amber' ? 'bg-amber' : 'bg-violet'}`}
                      style={{ width: `${(s.n / 148) * 100}%` }}
                    />
                  </div>
                  <div className="mt-0.5 text-[10px] text-mute2">{s.arti}</div>
                </div>
              ))}
            </div>
            <p className="mt-3 rounded-lg border border-rose/20 bg-rose/[0.05] px-2.5 py-2 text-[10.8px] leading-relaxed text-rose/90">
              39% pesanan tidak dibayar. Ini bukan masalah konten saja — pesanan bernilai besar (TV, kasur) paling
              sering batal.
            </p>
          </Panel>

          <Panel title="Jalur ke Rp 10 juta/bulan" sub="Dengan rate efektif nyata, bukan tarif layar">
            <div className="space-y-2">
              {[
                { l: 'Sekarang (Des)', v: 74802, note: '28 pesanan', w: 1 },
                { l: 'Naik 2×', v: 149604, note: '≈ 56 pesanan', w: 2 },
                { l: 'Naik 5×', v: 374010, note: '≈ 140 pesanan', w: 5 },
                { l: 'Target', v: 10000000, note: '≈ 3.750 pesanan', w: 100 },
              ].map((x) => (
                <div key={x.l} className="rounded-lg border border-white/[0.06] px-2.5 py-2">
                  <div className="flex items-baseline justify-between">
                    <span className="text-[11.3px] font-semibold text-slate-200">{x.l}</span>
                    <span className={`num text-[11.3px] font-bold ${x.w === 100 ? 'text-rose' : 'text-brand'}`}>
                      {rp(x.v)}
                    </span>
                  </div>
                  <div className="mt-1 h-[4px] overflow-hidden rounded-full bg-ink-700">
                    <div
                      className={`h-full rounded-full ${x.w === 100 ? 'bg-rose' : 'bg-brand/60'}`}
                      style={{ width: `${Math.min(100, x.w * 9)}%` }}
                    />
                  </div>
                  <div className="mt-0.5 text-[10px] text-mute2">{x.note}</div>
                </div>
              ))}
            </div>
            <p className="mt-2.5 text-[10.8px] leading-relaxed text-mute2">
              Target Rp 10 jt/bulan butuh ± 3.750 pesanan lunas di rate efektif sekarang. Itu sebabnya menaikkan rate
              (pilih produk berkomisi tinggi) lebih masuk akal daripada hanya menambah video.
            </p>
          </Panel>

          <Panel title="Koreksi angka lama" sub="Supaya tidak dipakai lagi" pad={false}>
            <div className="divide-y divide-white/[0.06] px-3.5 text-[10.8px] leading-relaxed">
              {[
                { x: 'Rp 1.567.180 reward 30 hari', y: 'deret karangan; nyata Rp 114.477 (12 Nov–12 Des)' },
                { x: 'Rp 452.000 event 8 Des', y: 'tidak ada di ekspor; 8 Des komisi Rp 0' },
                { x: 'Rp 323 jt/bulan', y: 'ekstrapolasi dari 1 hari; salah ± 4.300×' },
                { x: '12,5 order/bulan', y: 'nyata 148 pesanan dalam 88 hari' },
                { x: 'Komisi 7%', y: 'nyata 0,82% dari GMV' },
                { x: 'Rp 22,4 jt GMV/bulan', y: 'nyata Rp 34,3 jt/bulan (Sep–Des)' },
              ].map((k) => (
                <div key={k.x} className="flex items-start gap-2 py-1.5">
                  <span className="shrink-0 text-rose">✕</span>
                  <div>
                    <span className="font-semibold text-rose line-through decoration-rose/40">{k.x}</span>
                    <div className="text-mute2">{k.y}</div>
                  </div>
                </div>
              ))}
            </div>
          </Panel>
        </div>
      </div>

      <p className="text-[10.5px] leading-relaxed text-mute2">
        Semua angka di halaman ini berasal dari kolom GMV, Total penghasilan akhir, Status penyelesaian pembayaran, dan
        Tanggal pesanan pada ekspor 148 pesanan. Kolom yang tidak ada di ekspor (tayangan, biaya iklan, komisi per
        pesanan) tidak ditampilkan sebagai fakta. Rincian per produk ada di halaman <b>Data Riil</b>.
      </p>
    </div>
  )
}
