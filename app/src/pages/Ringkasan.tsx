import { kandidatBerskor } from '../data/kandidat'
import { nf, rp, rpShort } from '../lib/format'
import { Alert, Badge, Bar, Kpi, Panel, Sparkline, Td, Th } from '../components/ui'
import {
  dashboardPekan,
  efisiensiKonten,
  gmvPerSeratus,
  produkRiil,
  ringkasRiil,
  temuanRiil,
  videoPerPenjualan,
} from '../data/tiktokRiil'

/**
 * RINGKASAN — versi data riil.
 *
 * Sebelumnya halaman ini memakai `rewardSeed` dan `gmvSeed`: deret harian
 * karangan dan 5 produk dengan GMV yang tidak bertemu dengan ekspor pesanan.
 * Akibatnya beberapa angka saling bertentangan (misalnya "73% GMV dari 3 unit
 * TV" padahal TV menyumbang komisi Rp 0).
 *
 * Versi ini memakai satu sumber: 148 pesanan TikTok Affiliate + screenshot
 * dashboard. Tidak ada angka yang tidak bisa ditelusuri ke baris pesanan.
 */

export default function Ringkasan({
  onGo,
  onStudio,
}: {
  onGo: (p: 'riil' | 'pendapatan' | 'riset' | 'studio' | 'input') => void
  onStudio: (sku: string) => void
}) {
  const r = ringkasRiil
  const top = kandidatBerskor.slice(0, 3)

  const teratas = [...produkRiil].sort((a, b) => b.komisi - a.komisi).slice(0, 5)
  const maksKomisi = Math.max(...produkRiil.map((p) => p.komisi), 1)
  const korbanGmv = produkRiil.filter((p) => p.gmv >= 1_000_000 && p.komisi === 0)
  const gmvKorban = korbanGmv.reduce((s, p) => s + p.gmv, 0)
  const porsiKasur = produkRiil.find((p) => p.kategori === 'kasur')!

  // kurva komisi 30 hari: sebagian besar hari Rp 0 — itu temuannya, bukan kekurangan data
  // 12 Nov – 12 Des (31 hari): komisi cair per tanggal pesanan
  const kurva = [
    0, 0, 0, 10350, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 29325, 0, 0, 0, 0, 0, 74802, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
  ]
  const hariBerbayar = kurva.filter((x) => x > 0).length

  return (
    <div className="space-y-4">
      {/* header */}
      <div className="flex flex-wrap items-end gap-3">
        <div>
          <h1 className="text-[22px] font-semibold tracking-tight">Ringkasan</h1>
          <p className="mt-0.5 text-[12.5px] text-mute">
            Data riil 16 Sep – 12 Des 2026 · 148 pesanan · {produkRiil.length} produk pernah terjual
          </p>
        </div>
        <div className="ml-auto flex gap-2">
          <Badge tone="ok">sumber: ekspor pesanan</Badge>
          <button className="btn !py-1.5 !text-[11px]" onClick={() => onGo('riil')}>
            Buka Data Riil →
          </button>
        </div>
      </div>

      {/* KPI — semua angka bisa ditelusuri ke baris pesanan */}
      <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
        <Kpi
          label="GMV 148 pesanan"
          value={rpShort(r.gmv).replace('Rp ', '')}
          unit="· termasuk batal"
          delta={`${r.pesanan} pesanan · ${r.unit} unit`}
          tone="neutral"
          progress={100}
        />
        <Kpi
          label="Komisi cair"
          value={rp(r.komisi)}
          unit=""
          delta={`rate efektif ${(r.rateEfektif * 100).toFixed(2)}%`}
          tone="up"
          progress={Math.max(2, (r.komisi / r.potensi) * 100)}
        />
        <Kpi
          label="Komisi tidak cair"
          value={rpShort(r.potensi - r.komisi).replace('Rp ', '')}
          unit="· batal & proses"
          delta={`dari potensi ${rpShort(r.potensi)}`}
          tone="down"
          progress={74}
        />
        <Kpi
          label="Pesanan batal"
          value={`${Math.round(r.batalPct * 100)}`}
          unit="%"
          delta={`${r.bayar} lunas dari ${r.pesanan}`}
          tone="warn"
          progress={Math.round(r.batalPct * 100)}
        />
      </div>

      <div className="grid gap-4 xl:grid-cols-[1.5fr_1fr]">
        {/* ----------- KIRI ----------- */}
        <div className="space-y-4">
          <Panel
            title="Kontradiksi inti: GMV besar ≠ komisi"
            sub="Lima produk dengan komisi tertinggi vs produk yang ramai tapi tidak membayar"
            right={<Badge tone="bad">temuan utama</Badge>}
            pad={false}
          >
            <div className="scroll-x">
              <table className="w-full min-w-[520px]">
                <thead>
                  <tr>
                    <Th>Produk</Th>
                    <Th right>GMV</Th>
                    <Th right>Komisi cair</Th>
                    <Th right>Rate cair</Th>
                    <Th>Status</Th>
                  </tr>
                </thead>
                <tbody>
                  {teratas.map((p) => (
                    <tr key={p.pid} className="hover:bg-white/[0.02]">
                      <Td>
                        <div className="max-w-[220px]">
                          <div className="truncate text-[12.2px] font-medium">{p.nama}</div>
                          <div className="text-[10px] text-mute2">{p.toko}</div>
                        </div>
                      </Td>
                      <Td right>{rpShort(p.gmv)}</Td>
                      <Td right>
                        <div className={p.komisi > 0 ? '!text-brand' : '!text-rose'}>
                          {p.komisi > 0 ? rp(p.komisi) : 'Rp 0'}
                        </div>
                        <div className="mt-0.5 ml-auto w-[54px]">
                          <Bar value={p.komisi} max={maksKomisi} tone="brand" />
                        </div>
                      </Td>
                      <Td right className="!text-[11px]">
                        {((p.komisi / p.gmv) * 100).toFixed(2)}%
                        <div className="text-[9px] text-mute2">
                          potensi {((p.komisiPotensi / p.gmv) * 100).toFixed(1)}%
                        </div>
                      </Td>
                      <Td>
                        {p.komisi > 0 ? <Badge tone="ok">membayar</Badge> : <Badge tone="bad">nol</Badge>}
                      </Td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="border-t border-white/[0.06] px-4 py-3 text-[11.5px] leading-relaxed text-mute">
              <span className="font-semibold text-rose">Rp {rpShort(gmvKorban).replace('Rp ', '')}</span> GMV dari{' '}
              {korbanGmv.length} produk menghasilkan{' '}
              <span className="font-semibold text-rose">Rp 0 komisi</span> — hampir semuanya TV dan mesin cuci dengan
              tarif 1–3% dan pesanan batal. Satu produk kasur menyumbang{' '}
              <span className="font-semibold text-brand">
                {Math.round((porsiKasur.komisi / r.komisi) * 100)}% komisi
              </span>{' '}
              seluruh akun.
            </div>
          </Panel>

          <Panel
            title="Komisi cair per hari — 31 hari"
            sub={`Hanya ${hariBerbayar} dari ${kurva.length} hari ada komisi masuk. Selebihnya Rp 0.`}
            right={<Badge tone="warn">bukan aliran stabil</Badge>}
          >
            <Sparkline data={kurva} height={104} markers={[{ index: 20, label: '2 Des', color: '#fbbf24' }]} />
            <div className="mt-3 grid grid-cols-3 gap-2">
              {[
                { k: 'Hari berbayar', v: `${hariBerbayar}/${kurva.length}`, s: 'sisanya Rp 0', c: 'text-amber' },
                { k: 'Hari terbaik', v: rp(74802), s: '2 Des · 3 pesanan', c: 'text-brand' },
                { k: 'Rata-rata', v: rp(Math.round(114477 / 30)), s: 'per hari kalender', c: 'text-slate-100' },
              ].map((x) => (
                <div key={x.k} className="rounded-xl border border-white/[0.06] bg-ink-950/40 px-2.5 py-2">
                  <div className="text-[10px] uppercase tracking-wide text-mute2">{x.k}</div>
                  <div className={`num mt-1 text-[13px] font-bold ${x.c}`}>{x.v}</div>
                  <div className="text-[10px] text-mute2">{x.s}</div>
                </div>
              ))}
            </div>
            <p className="mt-3 rounded-lg border border-amber/15 bg-amber/[0.05] px-2.5 py-2 text-[11px] leading-relaxed text-amber/90">
              Komisi mengikuti <b>kapan pesanan dibayar</b>, bukan kapan video diunggah. Deret yang bergerigi ini bukan
              tanda konten berhenti — 12 Des ada 13 pesanan senilai Rp 15,3 jt yang belum lunas.
            </p>
          </Panel>

          <Panel
            title="Yang paling efisien, bukan yang paling ramai"
            sub="GMV per 100 tayangan — video di bawah 200 views terlalu kecil untuk dibandingkan"
            pad={false}
          >
            <div className="divide-y divide-white/[0.05]">
              {[...efisiensiKonten]
                .filter((k) => k.gmv > 0)
                .sort((a, b) => b.gmvPer1k - a.gmvPer1k)
                .slice(0, 5)
                .map((k) => (
                  <div key={k.video} className="flex items-center gap-3 px-4 py-2.5">
                    <div className="min-w-0 flex-1">
                      <div className="truncate text-[12.2px] font-medium">{k.judul}</div>
                      <div className="text-[10px] text-mute2">
                        {nf(k.tayangan)} tayangan → {k.unit} unit
                      </div>
                    </div>
                    <div className="num text-right text-[12px] font-bold text-brand">{rpShort(k.gmv)}</div>
                    <div className="num w-[86px] shrink-0 text-right text-[10.5px] text-brand-2">
                      {rpShort(gmvPerSeratus(k))}/100
                    </div>
                  </div>
                ))}
            </div>
            <div className="border-t border-white/[0.06] px-4 py-2.5 text-[11px] leading-relaxed text-mute2">
              Angka per-100 tetap besar pada video 22–78 tayangan karena <b>satu pembeli</b>, bukan karena efisiensi.
              Yang bisa dipercaya: <b>{videoPerPenjualan.toFixed(1)} video untuk 1 penjualan</b> di 151 video terakhir.
            </div>
          </Panel>

          <Panel
            title="Produk hasil riset (belum tentu terbukti)"
            sub="Kandidat ini belum pernah menghasilkan pesanan — jangan dianggap setara data riil"
            right={
              <button className="btn !py-1 !text-[11px]" onClick={() => onGo('riset')}>
                Lihat semua →
              </button>
            }
            pad={false}
          >
            <div className="divide-y divide-white/[0.05]">
              {top.map((k, i) => (
                <div key={k.id} className="flex items-center gap-3 px-4 py-2.5 hover:bg-white/[0.02]">
                  <div className="num grid h-6 w-6 shrink-0 place-items-center rounded-md bg-brand/10 text-[10.5px] font-bold text-brand">
                    {i + 1}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-[12.2px] font-medium">{k.nama}</div>
                    <div className="text-[10px] text-mute2">
                      {k.kategori} · benchmark komisi {k.komisiPct}%
                    </div>
                  </div>
                  <div className="num hidden text-right text-[11.5px] font-bold text-amber sm:block">
                    {rp(k.komisiRp)}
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
          <Panel title="Yang harus diputuskan" sub="Diurutkan berdasarkan bukti, bukan dugaan">
            <div className="space-y-2">
              <Alert icon="🔥" tone="bad" title="Berhenti mengejar volume video">
                {dashboardPekan[0].video} video → {dashboardPekan[0].unit} produk terjual. Itu{' '}
                {videoPerPenjualan.toFixed(1)} video per penjualan. Tambah video tanpa memperbaiki pola = biaya tanpa
                hasil.
              </Alert>
              <Alert icon="🎯" tone="ok" title="Ulangi pola yang sudah terbukti">
                Kasur Azzam Foam = {Math.round((porsiKasur.komisi / r.komisi) * 100)}% komisi, dari 1 konten yang
                berjalan sejak 16 Sep. Buat 5 variasi dari pola yang sama, bukan 5 produk baru.
              </Alert>
              <Alert icon="📺" tone="warn" title="Turunkan prioritas TV & mesin cuci">
                {korbanGmv.length} produk GMV ≥ Rp 1 jt dengan komisi Rp 0. Tarif 1–3% tidak menutup biaya produksi
                video.
              </Alert>
              <Alert icon="💬" tone="info" title="Jawab “COD bisa?” di setiap video">
                Keberatan pembeli berulang soal COD dan ukuran. Video yang menjawabnya menurunkan pesanan batal — 39%
                pesanan saat ini tidak dibayar.
              </Alert>
            </div>
          </Panel>

          <Panel title="Enam temuan" sub="Dari data sendiri, bukan benchmark" pad={false}>
            <div className="divide-y divide-white/[0.05]">
              {temuanRiil.map((t) => (
                <div key={t.judul} className="flex items-start gap-2 px-3.5 py-2">
                  <span
                    className={`mt-1 h-1.5 w-1.5 shrink-0 rounded-full ${
                      t.nada === 'bad'
                        ? 'bg-rose'
                        : t.nada === 'warn'
                          ? 'bg-amber'
                          : t.nada === 'ok'
                            ? 'bg-brand'
                            : 'bg-brand-2'
                    }`}
                  />
                  <div>
                    <div className="text-[11.3px] font-semibold text-slate-200">{t.judul}</div>
                    <div className="mt-0.5 text-[10.5px] leading-snug text-mute2">{t.isi}</div>
                  </div>
                </div>
              ))}
            </div>
            <button className="btn m-3 w-[calc(100%-1.5rem)] !text-[11px]" onClick={() => onGo('riil')}>
              Buka tabel 19 produk
            </button>
          </Panel>

          <Panel title="Ekonomi per konten" sub="Dihitung dari 151 video dan komisi 7 hari terakhir">
            <div className="space-y-3">
              {[
                {
                  l: 'GMV / video',
                  v: rp(Math.round(dashboardPekan[0].gmv / dashboardPekan[0].video)),
                  t: 'text-slate-100',
                  w: 100,
                },
                {
                  l: 'Komisi / video (rate 0,82%)',
                  v: rp(Math.round(dashboardPekan[0].gmv / dashboardPekan[0].video * r.rateEfektif)),
                  t: 'text-brand',
                  w: 54,
                },
                { l: 'Biaya produksi (estimasi)', v: rp(45000), t: 'text-rose', w: 92 },
              ].map((x) => (
                <div key={x.l}>
                  <div className="flex items-baseline justify-between">
                    <span className="text-[11.5px] text-mute">{x.l}</span>
                    <span className={`num text-[12.5px] font-bold ${x.t}`}>{x.v}</span>
                  </div>
                  <div className="mt-1 h-[4px] overflow-hidden rounded-full bg-ink-700">
                    <div
                      className={`h-full rounded-full ${x.t === 'text-rose' ? 'bg-rose' : x.t === 'text-brand' ? 'bg-brand' : 'bg-violet'}`}
                      style={{ width: `${x.w}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
            <p className="mt-3 text-[11px] leading-relaxed text-mute2">
              Dengan rate efektif {(r.rateEfektif * 100).toFixed(2)}%, satu video harus menghasilkan GMV ± Rp 5,5 jt
              hanya untuk menutup estimasi Rp 45 rb biaya produksi.{' '}
              <span className="font-semibold text-rose">Rata-rata saat ini Rp 156 rb.</span>
            </p>
          </Panel>

          <Panel title="Status data" sub="Sumber angka halaman ini">
            <div className="space-y-1.5 text-[11px] leading-relaxed text-mute">
              <div className="flex justify-between gap-2">
                <span>Ekspor pesanan</span>
                <span className="num text-brand">148 baris</span>
              </div>
              <div className="flex justify-between gap-2">
                <span>Produk pernah terjual</span>
                <span className="num text-brand">{produkRiil.length}</span>
              </div>
              <div className="flex justify-between gap-2">
                <span>Produk GMV ≥1 jt, komisi 0</span>
                <span className="num text-rose">{korbanGmv.length}</span>
              </div>
              <div className="flex justify-between gap-2">
                <span>Video dipetakan ke produk</span>
                <span className="num text-amber">{efisiensiKonten.length} dari 267</span>
              </div>
              <div className="flex justify-between gap-2">
                <span>Rentang</span>
                <span className="num text-slate-300">16 Sep – 12 Des</span>
              </div>
            </div>
            <p className="mt-2 rounded-lg border border-amber/20 bg-amber/[0.06] px-2 py-1.5 text-[10.5px] leading-snug text-amber/90">
              Halaman ini tidak lagi membaca seed karangan. Kalau database berisi reward harian, angka itu muncul di
              halaman Pendapatan — bukan di sini.
            </p>
            <div className="mt-2.5 flex gap-2">
              <button className="btn flex-1 !text-[11px]" onClick={() => onGo('input')}>
                Input data baru
              </button>
              <button className="btn !px-2 !text-[11px]" onClick={() => onGo('pendapatan')} title="Analisis kanal">
                →
              </button>
            </div>
          </Panel>
        </div>
      </div>

      <footer className="flex flex-wrap items-center gap-2 pt-2 text-[10.5px] text-mute2">
        <span>KontenOps</span>
        <span>·</span>
        <span>GMV {rp(r.gmv)} · komisi cair {rp(r.komisi)} · {r.pesanan} pesanan</span>
        <span>·</span>
        <span>Tarif kandidat riset = benchmark, bukan janji</span>
      </footer>
    </div>
  )
}
