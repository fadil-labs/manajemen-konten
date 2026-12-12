import { turunan, useData } from '../lib/data'
import { kandidatBerskor } from '../data/kandidat'
import { totalKonten } from '../data/seed'
import { nf, rp, rpShort } from '../lib/format'
import { Alert, Badge, Bar, Kpi, Panel, Sparkline, Td, Th } from '../components/ui'

export default function Ringkasan({
  onGo,
  onStudio,
}: {
  onGo: (p: 'pendapatan' | 'riset' | 'studio' | 'input') => void
  onStudio: (sku: string) => void
}) {
  const { reward: reward30, gmv: gmvProduk, aliran, status, pesan, muatUlang } = useData()
  const t = turunan(reward30, gmvProduk)
  const mcuci = t.mcuci
  const semua = [...gmvProduk, mcuci]
  const maxTayangan = Math.max(...semua.map((p) => p.tayangan), 1)
  const reward30Total = t.totalReward
  const rataHarian = t.rataHarian
  const rataNonEvent = t.rataNonEvent
  const eventTotal = t.eventTotal
  const rewardPerKonten = reward30Total / 86
  const rewardLifetimePerKonten = 2867382 / totalKonten
  const top = kandidatBerskor.slice(0, 3)
  const nonEvent = reward30.filter((d) => d.jenis !== 'event')
  const hariTerisi = new Set(reward30.map((d) => d.d)).size
  const kelengkapan = Math.min(100, Math.round((hariTerisi / 30) * 100))
  const peakIdx = reward30.findIndex((d) => d.r === Math.max(...reward30.map((x) => x.r)))

  return (
    <div className="space-y-4">
      {/* header */}
      <div className="flex flex-wrap items-end gap-3">
        <div>
          <h1 className="text-[22px] font-semibold tracking-tight">Ringkasan</h1>
          <p className="mt-0.5 text-[12.5px] text-mute">
            Jumat, 12 Desember 2026 · 12 akun · 29 SKU · {nf(totalKonten)} konten
          </p>
        </div>
        <div className="ml-auto flex gap-1.5 rounded-xl border border-white/[0.08] bg-ink-900/70 p-1">
          {['7 hari', '30 hari', '60 hari'].map((t, i) => (
            <button
              key={t}
              className={`rounded-lg px-2.5 py-1.5 text-[11.5px] font-semibold transition ${
                i === 1 ? 'bg-ink-700 text-slate-100' : 'text-mute hover:text-slate-200'
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* KPI */}
      <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
        <Kpi
          label="Reward 30 hari"
          value={rpShort(reward30Total).replace('Rp ', '')}
          unit="· +20,5%"
          delta={`${rp(rataHarian)}/hari · 100% 1 kanal`}
          tone="up"
          progress={22}
        />
        <Kpi
          label="Konten yang membayar"
          value="Rp 18.223"
          unit="/konten"
          delta={`Lifetime hanya ${rp(rewardLifetimePerKonten)}`}
          tone="down"
          progress={9}
        />
        <Kpi
          label="Ketergantungan kanal"
          value="100"
          unit="%"
          delta={`${aliran.filter((a) => !a.aktif).length} aliran lain Rp 0`}
          tone="down"
          progress={100}
        />
        <Kpi
          label="Tayangan tanpa pendapatan"
          value="82"
          unit="%"
          hint="Samsung WABOH42 → Rp 0 GMV"
          tone="warn"
          progress={82}
        />
      </div>

      <div className="grid gap-4 xl:grid-cols-[1.5fr_1fr]">
        {/* ----------- KIRI ----------- */}
        <div className="space-y-4">
          {/* kontradiksi */}
          <Panel
            title="Kontradiksi inti: ramai ≠ membayar"
            sub="30 hari terakhir · tayangan dibanding pendapatan sebenarnya"
            right={<Badge tone="bad">temuan utama</Badge>}
            pad={false}
          >
            <div className="scroll-x">
              <table className="w-full min-w-[560px]">
                <thead>
                  <tr>
                    <Th>Produk</Th>
                    <Th right>Tayangan</Th>
                    <Th right>Posisi</Th>
                    <Th right>GMV</Th>
                    <Th>Kuadran</Th>
                  </tr>
                </thead>
                <tbody>
                  {semua.map((p) => {
                    const bocor = p.tayangan > 50000 && p.gmv === 0
                    const besar = p.gmv >= 1700000
                    return (
                      <tr key={p.sku} className="group hover:bg-white/[0.02]">
                        <Td>
                          <div className="flex items-center gap-2">
                            <span className="grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-ink-700 text-[11px]">
                              {p.brand === 'Samsung' ? '🧺' : p.brand === 'Xiaomi' ? '📺' : p.brand === 'COOCAA' ? '🖥️' : p.brand === 'Soseki' ? '🥛' : '🍎'}
                            </span>
                            <div className="min-w-0">
                              <div className="truncate text-[12.3px] font-medium">{p.nama}</div>
                              <div className="text-[10.5px] text-mute2">{p.brand}</div>
                            </div>
                          </div>
                        </Td>
                        <Td right>{nf(p.tayangan)}</Td>
                        <Td right className="!font-normal">
                          <Bar value={p.tayangan} max={maxTayangan} tone={bocor ? 'rose' : 'brand'} />
                        </Td>
                        <Td right className={bocor ? '!text-rose' : besar ? '!text-brand' : ''}>
                          {p.gmv === 0 ? 'Rp 0' : rpShort(p.gmv)}
                        </Td>
                        <Td>
                          {bocor ? (
                            <Badge tone="bad">kebocoran</Badge>
                          ) : besar ? (
                            <Badge tone="ok">perbesar</Badge>
                          ) : (
                            <Badge tone="warn">kecil</Badge>
                          )}
                        </Td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
            <div className="border-t border-white/[0.06] px-4 py-3 text-[11.5px] leading-relaxed text-mute">
              <span className="font-semibold text-rose">82% tayangan</span> berasal dari SKU yang{' '}
              <span className="font-semibold text-rose">tidak menghasilkan rupiah</span>, sementara{' '}
              <span className="font-semibold text-brand">73% GMV</span> datang dari 3 unit TV yang porsi tayangannya kecil.
              Ini masalah <em>alokasi produk</em>, bukan jumlah konten.
            </div>
          </Panel>

          {/* kurva reward */}
          <Panel
            title="Kurva reward — baseline vs event"
            sub="Lonjakan 8 Des lalu kembali datar: pendapatan berbasis kampanye, bukan aliran stabil"
            right={<Badge tone="info">MoM +20,5%</Badge>}
          >
            <Sparkline
              data={reward30.map((d) => d.r)}
              height={104}
              markers={[{ index: peakIdx, label: '8 Des', color: '#fbbf24' }]}
            />
            <div className="mt-3 grid grid-cols-3 gap-2">
              {[
                { k: 'Hari biasa', v: rp(rataNonEvent), s: `${nonEvent.length} hari`, c: 'text-slate-100' },
                { k: 'Hari event', v: rp(eventTotal), s: `${reward30.filter((d) => d.jenis === 'event').length} hari`, c: 'text-amber' },
                { k: 'Puncak 8 Des', v: rp(452000), s: '≈ 15× hari biasa', c: 'text-brand' },
              ].map((x) => (
                <div key={x.k} className="rounded-xl border border-white/[0.06] bg-ink-950/40 px-2.5 py-2">
                  <div className="text-[10px] uppercase tracking-wide text-mute2">{x.k}</div>
                  <div className={`num mt-1 text-[13px] font-bold ${x.c}`}>{x.v}</div>
                  <div className="text-[10px] text-mute2">{x.s}</div>
                </div>
              ))}
            </div>
            <p className="mt-3 rounded-lg border border-amber/15 bg-amber/[0.05] px-2.5 py-2 text-[11px] leading-relaxed text-amber/90">
              ⚠ Persentase +323,8% (7 hari) dan +414,4% (60 hari) adalah artefak basis kecil — bukan tren. Pakai MoM
              +20,5% untuk perencanaan.
            </p>
          </Panel>

          {/* peluang */}
          <Panel
            title="Peluang teratas dari riset"
            sub="Lolos kriteria: komisi ≥5% · harga > Rp 700 rb · pesaing sedikit · seller beriklan"
            right={
              <button className="btn !py-1 !text-[11px]" onClick={() => onGo('riset')}>
                Lihat 25 kandidat →
              </button>
            }
            pad={false}
          >
            <div className="divide-y divide-white/[0.05]">
              {top.map((k, i) => (
                <div key={k.id} className="flex items-center gap-3 px-4 py-3 hover:bg-white/[0.02]">
                  <div className="num grid h-6 w-6 shrink-0 place-items-center rounded-md bg-brand/10 text-[10.5px] font-bold text-brand">
                    {i + 1}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-[12.5px] font-medium">{k.nama}</div>
                    <div className="mt-0.5 text-[10.5px] text-mute2">
                      {k.kategori} · komisi {k.komisiPct}% · pesaing {k.pesaing} · iklan {k.iklan}
                    </div>
                  </div>
                  <div className="hidden text-right sm:block">
                    <div className="num text-[12px] font-bold text-brand">{rp(k.komisiRp)}</div>
                    <div className="text-[10px] text-mute2">per order</div>
                  </div>
                  <button className="btn !px-2 !py-1 !text-[10.5px]" onClick={() => onStudio(k.id)}>
                    Prompt
                  </button>
                </div>
              ))}
            </div>
          </Panel>
        </div>

        {/* ----------- KANAN ----------- */}
        <div className="space-y-4">
          <Panel title="Yang harus diputuskan" sub="Diurutkan berdasarkan dampak">
            <div className="space-y-2">
              <Alert icon="🔥" tone="bad" title="Realokasi 30–40% slot mesin cuci → TV">
                82% tayangan ke SKU yang hari itu Rp 0. Tukar target slot, tanpa menambah konten baru.
              </Alert>
              <Alert icon="🔒" tone="warn" title="100% pendapatan dari 1 program">
                9 aliran lain Rp 0. Tarif platform berubah = pendapatan langsung berubah.
              </Alert>
              <Alert icon="💸" tone="warn" title="Rp 18.223 per konten/bulan">
                1.068 konten seumur hidup cuma Rp 2,87 jt. Konten belum jadi aset — masih biaya.
              </Alert>
              <Alert icon="📺" tone="ok" title="Produk yang menjual kurang dipromosikan">
                3 unit TV = 73% GMV tapi porsi kontennya kecil. Ini peluang termurah.
              </Alert>
            </div>
          </Panel>

          <Panel
            title="Peta 10 aliran pendapatan"
            sub="1 aktif · 9 nol — LIVE peluang terbesar"
            right={<Badge tone="bad">1/10</Badge>}
          >
            <div className="space-y-1.5">
              {aliran.map((a) => (
                <div key={a.nama} className="flex items-center gap-2">
                  <span
                    className={`h-1.5 w-1.5 shrink-0 rounded-full ${
                      a.aktif ? 'bg-brand' : a.prioritas === 'uji' ? 'bg-violet' : 'bg-ink-600'
                    }`}
                  />
                  <span className={`truncate text-[11.5px] ${a.aktif ? 'text-slate-100' : 'text-mute'}`}>{a.nama}</span>
                  <span className="num ml-auto text-[10px] font-semibold text-mute2">{a.aktif ? '100%' : '0%'}</span>
                </div>
              ))}
            </div>
            <button className="btn mt-3 w-full !text-[11px]" onClick={() => onGo('pendapatan')}>
              Buka analisis kanal
            </button>
          </Panel>

          <Panel title="Ekonomi per konten" sub="Tiga angka yang menentukan">
            <div className="space-y-3">
              {[
                { l: 'Komisi / konten / bulan', v: rp(rewardPerKonten), t: 'text-brand', w: 100 },
                { l: 'Biaya produksi (estimasi)', v: rp(45000), t: 'text-rose', w: 58 },
                { l: 'Margin', v: rp(rewardPerKonten - 45000), t: 'text-rose', w: 10 },
              ].map((x) => (
                <div key={x.l}>
                  <div className="flex items-baseline justify-between">
                    <span className="text-[11.5px] text-mute">{x.l}</span>
                    <span className={`num text-[12.5px] font-bold ${x.t}`}>{x.v}</span>
                  </div>
                  <div className="mt-1 h-[4px] overflow-hidden rounded-full bg-ink-700">
                    <div className={`h-full rounded-full ${x.t === 'text-brand' ? 'bg-brand' : 'bg-rose'}`} style={{ width: `${x.w}%` }} />
                  </div>
                </div>
              ))}
            </div>
            <p className="mt-3 text-[11px] leading-relaxed text-mute2">
              Margin negatif. Menambah volume konten <span className="font-semibold text-rose">memperbesar kerugian</span> —
              yang dibutuhkan nilai per konten, bukan jumlah.
            </p>
          </Panel>

          <Panel
            title="Status data"
            sub={
              status === 'siap'
                ? 'Tersambung Supabase · tersimpan permanen'
                : status === 'memuat'
                  ? 'Menghubungkan database…'
                  : 'Hanya TikTok Affiliate · akses PC'
            }
          >
            <div className="flex items-center gap-3">
              <div className="relative">
                <svg width="52" height="52" viewBox="0 0 44 44" className="-rotate-90">
                  <circle cx="22" cy="22" r="18" fill="none" stroke="rgba(255,255,255,.08)" strokeWidth="4" />
                  <circle
                    cx="22"
                    cy="22"
                    r="18"
                    fill="none"
                    stroke="#fbbf24"
                    strokeWidth="4"
                    strokeLinecap="round"
                    strokeDasharray={2 * Math.PI * 18}
                    strokeDashoffset={2 * Math.PI * 18 * (1 - kelengkapan / 100)}
                  />
                </svg>
                <span className="num absolute inset-0 grid place-items-center text-[11px] font-bold text-amber">{kelengkapan}%</span>
              </div>
              <div className="text-[11.5px] leading-relaxed text-mute">
                {hariTerisi} dari 30 hari terisi.
                <br />
                <span className="text-mute2">
                  {status === 'siap'
                    ? 'Dibaca dari database · input baru langsung tampil di halaman ini.'
                    : status === 'memuat'
                      ? 'Menunggu data dari database; sementara memakai angka lampiran.'
                      : 'Memakai data lampiran — hubungkan database agar input tersimpan permanen.'}
                </span>
              </div>
            </div>
            {pesan && (
              <p className="mt-2 rounded-lg border border-amber/20 bg-amber/[0.06] px-2 py-1.5 text-[10.5px] leading-snug text-amber/90">
                {pesan}
              </p>
            )}
            <div className="mt-3 flex gap-2">
              <button className="btn flex-1 !text-[11px]" onClick={() => onGo('input')}>
                Isi hari yang kosong
              </button>
              <button className="btn !px-2 !text-[11px]" onClick={() => void muatUlang()} title="Muat ulang dari database">
                ⟳
              </button>
            </div>
          </Panel>
        </div>
      </div>

      <footer className="flex flex-wrap items-center gap-2 pt-2 text-[10.5px] text-mute2">
        <span>KontenOps · pratinjau fungsional</span>
        <span>·</span>
        <span>Angka bersumber dari planner 2026, 4 tangkapan statistik &amp; 3 tangkapan Analitik Reward</span>
        <span>·</span>
        <span>Komisi kandidat = benchmark kategori, perlu verifikasi</span>
      </footer>
    </div>
  )
}
