import { turunan, useData } from '../lib/data'
import { pct, rp, rpShort } from '../lib/format'
import { Badge, Bar, Kpi, Panel, Sparkline, Td, Th } from '../components/ui'

export default function Pendapatan() {
  const { reward: reward30, gmv: gmvProduk, aliran, status, pesan } = useData()
  const t = turunan(reward30, gmvProduk)
  const reward30Total = t.totalReward
  const eventTotal = t.eventTotal
  const eventHari = reward30.filter((d) => d.jenis === 'event')
  const tujuhHari = t.tujuhHari
  const totalGmv = t.totalGmv
  const orderPerBulan = 12.5
  const nonEvent = reward30.filter((d) => d.jenis !== 'event')
  const rataNonEvent = t.rataNonEvent
  const komisiPct = totalGmv ? reward30Total / (totalGmv * 30) : 0

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-end gap-3">
        <div>
          <h1 className="text-[22px] font-semibold tracking-tight">Pendapatan</h1>
          <p className="mt-0.5 text-[12.5px] text-mute">
            Reward komisi dari TikTok Affiliate · angka otoritatif platform
          </p>
        </div>
        <div className="ml-auto flex flex-wrap items-center gap-2">
          <span
            className={`rounded-lg border px-2 py-1 text-[10.5px] font-semibold ${
              status === 'siap'
                ? 'border-brand/25 bg-brand/[0.07] text-brand'
                : 'border-white/10 bg-white/[0.03] text-mute'
            }`}
            title={pesan ?? ''}
          >
            {status === 'siap' ? '● live dari database' : '○ data lampiran'}
          </span>
          <div className="flex gap-1.5 rounded-xl border border-white/[0.08] bg-ink-900/70 p-1">
          {['7 hari', '30 hari', '60 hari'].map((t, i) => (
            <button
              key={t}
              className={`rounded-lg px-2.5 py-1.5 text-[11.5px] font-semibold ${
                i === 1 ? 'bg-ink-700 text-slate-100' : 'text-mute'
              }`}
            >
              {t}
            </button>
          ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
        <Kpi label="Reward 30 hari" value={rpShort(reward30Total).replace('Rp ', '')} unit="jt" delta="+20,5% MoM" tone="up" progress={22} />
        <Kpi label="Reward / hari" value={rpShort(reward30Total / 30).replace('Rp ', '')} unit="rb" delta="± 12,5 order/bulan" tone="neutral" progress={18} />
        <Kpi label="Reward 7 hari" value={rpShort(tujuhHari).replace('Rp ', '')} unit="rb" delta="+323,8%* (basis kecil)" tone="warn" progress={48} />
        <Kpi label="Hari event" value={`${eventHari.length}`} unit="hari" delta={`${rp(eventTotal)} dari event`} tone="up" progress={29} />
      </div>

      <div className="grid gap-4 xl:grid-cols-[1.4fr_1fr]">
        <div className="space-y-4">
          <Panel title="Kurva reward harian" sub="12 Nov – 11 Des 2026 · 30 hari">
            <Sparkline data={reward30.map((d) => d.r)} height={130} markers={[{ index: 26, label: '8 Des', color: '#fbbf24' }]} />
            <div className="mt-4 grid grid-cols-3 gap-2">
              <div className="rounded-xl border border-white/[0.06] bg-ink-950/40 p-2.5">
                <div className="text-[10px] uppercase tracking-wide text-mute2">Hari biasa</div>
                <div className="num mt-1 text-[13.5px] font-bold">{rp(rataNonEvent)}</div>
                <div className="text-[10px] text-mute2">{nonEvent.length} hari</div>
              </div>
              <div className="rounded-xl border border-amber/20 bg-amber/[0.05] p-2.5">
                <div className="text-[10px] uppercase tracking-wide text-amber/70">Hari event</div>
                <div className="num mt-1 text-[13.5px] font-bold text-amber">{rp(eventTotal)}</div>
                <div className="text-[10px] text-amber/60">{eventHari.length} hari</div>
              </div>
              <div className="rounded-xl border border-brand/20 bg-brand/[0.05] p-2.5">
                <div className="text-[10px] uppercase tracking-wide text-brand/70">Puncak</div>
                <div className="num mt-1 text-[13.5px] font-bold text-brand">{rp(452000)}</div>
                <div className="text-[10px] text-brand/60">8 Des</div>
              </div>
            </div>
            <div className="mt-3 rounded-xl border border-amber/15 bg-amber/[0.05] p-3">
              <div className="text-[11.5px] font-semibold text-amber">Penting: 28,8% pendapatan dari 4 hari event</div>
              <p className="mt-1 text-[11px] leading-relaxed text-mute">
                8 Des melonjak ke Rp 452 rb lalu kembali ke ± Rp 35 rb. Ini pola kampanye, bukan pertumbuhan organik.
                Kalau aplikasi mencampur keduanya, Anda akan mengira bisnisnya tumbuh jauh lebih cepat dari kenyataan.
              </p>
            </div>
          </Panel>

          <Panel title="GMV teratribusi per produk" sub="Daftar produk · 12 Des 2026 · 6 unit" pad={false}>
            <div className="scroll-x">
              <table className="w-full min-w-[560px]">
                <thead>
                  <tr>
                    <Th>Produk</Th>
                    <Th right>GMV</Th>
                    <Th right>Unit</Th>
                    <Th right>Harga/unit</Th>
                    <Th right>Porsi</Th>
                  </tr>
                </thead>
                <tbody>
                  {gmvProduk.map((p) => (
                    <tr key={p.sku} className="hover:bg-white/[0.02]">
                      <Td>
                        <div className="text-[12.3px] font-medium">{p.nama}</div>
                        <div className="text-[10.5px] text-mute2">{p.sku}</div>
                      </Td>
                      <Td right className="!text-brand">{rp(p.gmv)}</Td>
                      <Td right>{p.unit}</Td>
                      <Td right className="!font-normal !text-mute">{rp(p.gmv / p.unit)}</Td>
                      <Td right>
                        <div className="flex items-center justify-end gap-2">
                          <div className="w-16">
                            <Bar value={p.pctGmv} max={50} tone="brand" />
                          </div>
                          <span className="num w-10 text-[10.5px]">{pct(p.pctGmv)}</span>
                        </div>
                      </Td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="border-t border-white/[0.06] px-4 py-2.5 text-[11px] text-mute">
              3 unit TV = <span className="font-semibold text-brand">73,3% GMV</span>. Satu unit TV 55" = 48% pendapatan hari itu.
            </div>
          </Panel>
        </div>

        <div className="space-y-4">
          <Panel title="Peta 10 aliran pendapatan" sub="Hanya 1 aktif" right={<Badge tone="bad">1/10</Badge>}>
            <div className="space-y-1">
              {aliran.map((a) => (
                <div key={a.nama} className="flex items-center gap-2 rounded-lg px-1 py-1.5 transition hover:bg-white/[0.03]">
                  <span
                    className={`h-1.5 w-1.5 shrink-0 rounded-full ${
                      a.aktif ? 'bg-brand' : a.prioritas === 'uji' ? 'bg-violet' : 'bg-ink-600'
                    }`}
                  />
                  <div className="min-w-0 flex-1">
                    <div className={`truncate text-[11.5px] font-medium ${a.aktif ? 'text-slate-100' : 'text-mute'}`}>
                      {a.nama}
                    </div>
                    <div className="truncate text-[9.8px] text-mute2">{a.catatan}</div>
                  </div>
                  <span className="num shrink-0 text-[10px] font-bold text-mute2">{a.aktif ? '100%' : '0%'}</span>
                </div>
              ))}
            </div>
          </Panel>

          <Panel title="Jalur ke Rp 10 juta/bulan" sub="Matematika, bukan motivasi">
            <div className="space-y-2">
              {[
                { l: 'Sekarang', o: '12,5', r: rp(1567180), b: 'w0', t: 'text-mute', cls: 'bg-ink-700' },
                { l: 'Naik 2×', o: '25', r: rp(3100000), b: 'w3.7', t: 'text-brand', cls: 'bg-brand/60' },
                { l: 'Target', o: '80', r: rp(10000000), b: 'w6.4', t: 'text-amber', cls: 'bg-amber/60' },
              ].map((x) => (
                <div key={x.l} className="rounded-lg border border-white/[0.06] px-2.5 py-2">
                  <div className="flex items-baseline justify-between">
                    <span className={`text-[11.5px] font-semibold ${x.t}`}>{x.l}</span>
                    <span className="num text-[11.5px] font-bold">{x.r}</span>
                  </div>
                  <div className="mt-1 flex items-center gap-2">
                    <div className="h-[4px] flex-1 overflow-hidden rounded-full bg-ink-700">
                      <div className={`h-full ${x.cls}`} style={{ width: `${x.o === '12,5' ? 16 : x.o === '25' ? 31 : 100}%` }} />
                    </div>
                    <span className="num text-[10px] text-mute2">{x.o} order/bln</span>
                  </div>
                </div>
              ))}
            </div>
            <p className="mt-2.5 text-[10.8px] leading-relaxed text-mute2">
              Butuh +1 order tiap 2,4 hari untuk naik 2×. Untuk Rp 10 jt, perlu aliran kedua atau brand deal
              dengan komisi lebih tinggi.
            </p>
          </Panel>

          <Panel title="Koreksi angka" sub="Transparansi">
            <div className="space-y-2 text-[11px] leading-relaxed">
              <div className="flex items-start gap-2">
                <span className="text-rose">✕</span>
                <div>
                  <span className="font-semibold text-rose">Rp 323 jt/bulan</span> — ekstrapolasi saya dari 1 hari terbaik.
                  <span className="text-mute2"> Salah, terlalu tinggi ±14×.</span>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-brand">✓</span>
                <div>
                  <span className="font-semibold text-brand">Rp 1,57 jt/bulan</span> — dari Analitik Reward 30 hari.
                  <span className="text-mute2"> Angka nyata.</span>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-amber">≈</span>
                <div>
                  <span className="font-semibold text-amber">Rp 22,4 jt GMV/bulan</span> — turunan (proxy komisi 7%).
                  <span className="text-mute2"> Perlu verifikasi.</span>
                </div>
              </div>
            </div>
          </Panel>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Panel title="Apa yang berubah kalau..." sub="Simulasi cepat">
          <div className="space-y-2 text-[11.3px] leading-relaxed">
            <div className="rounded-lg border border-brand/15 bg-brand/[0.05] p-2.5">
              <div className="font-semibold text-brand">+10 konten TV / bulan</div>
              <p className="mt-0.5 text-mute">
                Kalau 1 dari 10 menghasilkan order Rp 5,2 jt (komisi 5,5%) → +Rp 28,6 rb × 1 = tambahan kecil per order,
                tapi nilai ordernya besar.
              </p>
            </div>
            <div className="rounded-lg border border-violet/15 bg-violet/[0.05] p-2.5">
              <div className="font-semibold text-violet">Brand deal langsung 15%</div>
              <p className="mt-0.5 text-mute">
                1 unit TV Rp 5,2 jt × 15% = Rp 780 rb — 2,7× lebih besar dari komisi affiliate 5,5%.
              </p>
            </div>
          </div>
        </Panel>

        <Panel title="Yang tidak bisa dijawab" sub="Keterbatasan data — jujur">
          <ul className="space-y-1.5 text-[11.3px] leading-relaxed text-mute">
            <li>· Komisi per order individual</li>
            <li>· Penjualan non-affiliate</li>
            <li>· Sumber trafik &amp; retensi</li>
            <li>· Belanja iklan pesaing</li>
            <li>· Data toko sendiri (Seller)</li>
          </ul>
          <p className="mt-2 text-[10.5px] leading-relaxed text-mute2">
            Semua yang tidak ada di dashboard TikTok Affiliate tidak akan muncul di aplikasi ini sebagai fakta.
          </p>
        </Panel>

        <Panel title="Prioritas berikutnya" sub="Urut dampak">
          <ol className="space-y-2 text-[11.3px] leading-relaxed">
            {[
              'Buka aliran kedua (LIVE) — risiko terbesar saat ini',
              'Realokasi slot mesin cuci → TV',
              'Uji 3 produk baru dari riset (bukan 17)',
              'Verifikasi komisi riil tiap produk di app',
            ].map((t, i) => (
              <li key={t} className="flex gap-2">
                <span className="num grid h-4 w-4 shrink-0 place-items-center rounded bg-brand/12 text-[9.5px] font-bold text-brand">
                  {i + 1}
                </span>
                <span className="text-mute">{t}</span>
              </li>
            ))}
          </ol>
        </Panel>
      </div>

      <p className="text-[10.5px] text-mute2">
        Angka order/bulan ({orderPerBulan}) adalah turunan dari AOV Rp 1,8 jt &amp; proxy komisi {pct(komisiPct * 100)} — indikatif, bukan laporan resmi.
      </p>
    </div>
  )
}
