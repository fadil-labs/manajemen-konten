import { useMemo, useState } from 'react'
import { kandidatBerskor, type Pesaing } from '../data/kandidat'
import {
  peluangBerskor2,
  statistikPeluang,
  temuanRiset,
  asumsi,
  sumberRiset,
  penjualanUntukTarget,
  tarifRiil,
  type Tier,
} from '../data/risetPasar'
import { minggu, produkRencana, alokasiSlot, ditunda, SLOT_MINGGUAN, cekRealistis } from '../data/rencanaRiset'
import { promptVideo, promptUntuk, skuKeId } from '../data/prompts'
import { rp, rpShort, nf } from '../lib/format'
import { Badge, Panel, Td, Th } from '../components/ui'
import { bangunAlur, ringkasAlur, langkahPakai, katalogTanpaPeluang, type AlurProduk } from '../data/alurProduk'
import { useAlur } from '../lib/data'
import { simpanAlurProduk } from '../lib/repo'
import { pesanError } from '../lib/db'
import { sesiTulis } from '../lib/tulis'
import { TahapBar, TahapChip, LangkahList, FormVerifikasi, TarifRingkas, ProgresTahap } from '../components/AlurProduk'

const pesaingTone: Record<Pesaing, 'ok' | 'warn' | 'bad'> = { sedikit: 'ok', sedang: 'warn', banyak: 'bad' }

type Tab = 'alur' | 'peluang' | 'kandidat' | 'rencana' | 'sumber'

const tabLabel: { id: Tab; label: string; sub: string }[] = [
  { id: 'alur', label: 'Alur kerja', sub: '6 langkah + progres per produk' },
  { id: 'peluang', label: 'Peluang baru', sub: `${peluangBerskor2.length} produk · riset 12 Des` },
  { id: 'kandidat', label: 'Kandidat lama', sub: `${kandidatBerskor.length} produk` },
  { id: 'rencana', label: 'Rencana 4 pekan', sub: '15 Des – 11 Jan' },
  { id: 'sumber', label: 'Sumber & metode', sub: `${sumberRiset.length} rujukan` },
]

const tierMeta: Record<Tier, { label: string; tone: 'ok' | 'info' | 'mute'; hint: string }> = {
  inti: { label: 'inti', tone: 'ok', hint: 'konten utama, dapat slot' },
  pendukung: { label: 'pendukung', tone: 'info', hint: 'uji 2 konten' },
  pelengkap: { label: 'pelengkap', tone: 'mute', hint: 'isi keranjang saja' },
}

const statusMeta = {
  terverifikasi: { label: 'tarif riil', tone: 'ok' as const },
  benchmark: { label: 'benchmark', tone: 'warn' as const },
  'perlu-cek': { label: 'perlu dicek', tone: 'bad' as const },
}

export default function RisetProduk({
  onStudio,
  tabAwal = 'alur',
}: {
  onStudio: (sku: string) => void
  tabAwal?: Tab
}) {
  const [tab, setTab] = useState<Tab>(tabAwal)

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-end gap-3">
        <div>
          <h1 className="text-[22px] font-semibold tracking-tight">Riset Produk</h1>
          <p className="mt-0.5 text-[12.5px] text-mute">
            18 peluang satu niche (home &amp; living) · 16 prompt baru · rencana 4 pekan
          </p>
        </div>
        <div className="ml-auto flex flex-wrap items-center gap-2">
          <Badge tone="info">riset 12 Des 2026</Badge>
          <Badge tone="warn">angka pasar, bukan tarif akun</Badge>
        </div>
      </div>

      <div className="flex flex-wrap gap-1.5 rounded-xl border border-white/[0.07] bg-ink-900/50 p-1">
        {tabLabel.map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={`rounded-lg px-3 py-2 text-left transition ${
              tab === t.id ? 'bg-brand/[0.12] text-brand ring-1 ring-brand/25' : 'text-mute hover:bg-white/[0.04]'
            }`}
          >
            <div className="text-[12px] font-semibold">{t.label}</div>
            <div className="text-[10px] opacity-70">{t.sub}</div>
          </button>
        ))}
      </div>

      {tab === 'alur' && <TabAlur onStudio={onStudio} onTab={(t) => setTab(t)} />}
      {tab === 'peluang' && <TabPeluang onStudio={onStudio} />}
      {tab === 'kandidat' && <TabKandidat onStudio={onStudio} />}
      {tab === 'rencana' && <TabRencana onStudio={onStudio} />}
      {tab === 'sumber' && <TabSumber />}
    </div>
  )
}

/* ================================================================== PELUANG */

function TabPeluang({ onStudio }: { onStudio: (sku: string) => void }) {
  const [filterTier, setFilterTier] = useState<'semua' | Tier>('semua')
  const [filterKategori, setFilterKategori] = useState<string>('semua')
  const [buka, setBuka] = useState<string | null>(null)
  const s = statistikPeluang()

  const daftar = useMemo(
    () =>
      peluangBerskor2.filter(
        (p) =>
          (filterTier === 'semua' || p.tier === filterTier) &&
          (filterKategori === 'semua' || p.kategori === filterKategori),
      ),
    [filterTier, filterKategori],
  )

  return (
    <div className="space-y-4">
      {/* KPI */}
      <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
        {[
          { l: 'Peluang dianalisis', v: `${s.n}`, sub: `${s.terverifikasi} tarif riil · ${s.benchmark} benchmark` },
          { l: 'Komisi nominal median', v: rpShort(s.median).replace('Rp ', 'Rp'), sub: `rata-rata ${rpShort(s.rata)}` },
          {
            l: 'Lolos ambang ekonomi',
            v: `${s.layak}`,
            sub: `≥ Rp${nf(asumsi.biayaProduksiPerKonten)} per penjualan`,
          },
          { l: 'Tidak layak diprioritaskan', v: `${s.rugi}`, sub: 'komisi < biaya produksi konten' },
        ].map((x) => (
          <div key={x.l} className="panel p-3.5">
            <div className="label">{x.l}</div>
            <div className="num mt-1.5 text-[20px] font-bold text-brand">{x.v}</div>
            <div className="mt-0.5 text-[10.5px] leading-snug text-mute2">{x.sub}</div>
          </div>
        ))}
      </div>

      {/* temuan */}
      <Panel
        title="Enam temuan yang mengubah cara memilih produk"
        sub="Klik untuk membaca angka dan alasannya — semua dari sumber di tab Sumber"
      >
        <div className="grid gap-3 md:grid-cols-2">
          {temuanRiset.map((t) => (
            <div
              key={t.judul}
              className={`rounded-xl border p-3 ${
                t.nada === 'baik'
                  ? 'border-brand/25 bg-brand/[0.05]'
                  : t.nada === 'awas'
                    ? 'border-amber/25 bg-amber/[0.05]'
                    : 'border-white/[0.08] bg-ink-900/50'
              }`}
            >
              <div className="flex items-start gap-2">
                <span
                  className={`mt-[3px] text-[10px] font-bold ${
                    t.nada === 'baik' ? 'text-brand' : t.nada === 'awas' ? 'text-amber' : 'text-mute2'
                  }`}
                >
                  {t.nada === 'baik' ? '▲' : t.nada === 'awas' ? '!' : '·'}
                </span>
                <div className="min-w-0">
                  <div className="text-[12px] font-semibold leading-snug text-slate-100">{t.judul}</div>
                  <div className="num mt-0.5 text-[10.5px] font-semibold text-brand-2">{t.angka}</div>
                  <p className="mt-1.5 text-[11px] leading-relaxed text-mute">{t.isi}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Panel>

      {/* filter */}
      <Panel pad>
        <div className="flex flex-wrap items-center gap-2">
          <span className="label mr-1">Tier</span>
          {(['semua', 'inti', 'pendukung', 'pelengkap'] as const).map((t) => (
            <button
              key={t}
              onClick={() => setFilterTier(t)}
              className={`chip ring-1 ${
                filterTier === t ? 'bg-brand/12 text-brand ring-brand/25' : 'text-mute ring-white/10'
              }`}
            >
              {t}
            </button>
          ))}
          <span className="label ml-3 mr-1">Kategori</span>
          <select
            className="input !w-auto !py-1 !text-[11.5px]"
            value={filterKategori}
            onChange={(e) => setFilterKategori(e.target.value)}
          >
            <option value="semua">semua</option>
            {s.perKategori.map(([k]) => (
              <option key={k} value={k}>
                {k}
              </option>
            ))}
          </select>
          <span className="ml-auto text-[11.5px] text-mute">
            {daftar.length} dari {s.n} peluang
          </span>
        </div>
      </Panel>

      {/* daftar */}
      <div className="space-y-2">
        {daftar.map((p) => {
          const sku = Object.entries(skuKeId).find(([, id]) => id === p.id)?.[0] ?? ''
          const prompts = sku ? promptUntuk(sku) : []
          const terbuka = buka === p.id
          return (
            <div key={p.id} className="panel overflow-hidden">
              <button
                onClick={() => setBuka(terbuka ? null : p.id)}
                className="flex w-full items-start gap-3 px-4 py-3 text-left transition-colors hover:bg-white/[0.022]"
              >
                <div className="w-10 shrink-0 pt-0.5 text-center">
                  <div className="num text-[16px] font-bold leading-none text-brand">{p.skor}</div>
                  <div className="mt-0.5 text-[9px] text-mute2">skor</div>
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="text-[12.5px] font-semibold text-slate-100">{p.nama}</span>
                    <Badge tone={statusMeta[p.status].tone}>{statusMeta[p.status].label}</Badge>
                    <Badge tone={tierMeta[p.tier].tone}>{tierMeta[p.tier].label}</Badge>
                  </div>
                  <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-[10.5px] text-mute2">
                    <span>{p.kategori}</span>
                    <span>
                      {rpShort(p.hargaMin)}–{rpShort(p.hargaMax)}
                    </span>
                    <span>
                      komisi{' '}
                      {p.komisiMinPct === p.komisiMaxPct ? `${p.komisiMinPct}%` : `${p.komisiMinPct}–${p.komisiMaxPct}%`}
                    </span>
                    <span className="text-brand">
                      {rp(p.komisiNominal)}/penjualan
                    </span>
                    {prompts.length > 0 && <span className="text-brand-2">{prompts.length} prompt</span>}
                  </div>
                </div>
                <div className="shrink-0 pt-1 text-[10px] text-mute2">{terbuka ? '▲' : '▼'}</div>
              </button>

              {terbuka && (
                <div className="border-t border-white/[0.06] px-4 py-3">
                  <div className="grid gap-3 md:grid-cols-2">
                    <div>
                      <div className="label mb-1">Bukti permintaan</div>
                      <p className="text-[11.5px] leading-relaxed text-mute">{p.bukti}</p>
                    </div>
                    <div>
                      <div className="label mb-1">Kenapa cocok dengan niche Anda</div>
                      <p className="text-[11.5px] leading-relaxed text-mute">{p.kaitanNiche}</p>
                    </div>
                    <div>
                      <div className="label mb-1">Risiko</div>
                      <p className="text-[11.5px] leading-relaxed text-amber/90">{p.risiko}</p>
                    </div>
                    <div>
                      <div className="label mb-1">Format konten yang disarankan</div>
                      <p className="text-[11.5px] leading-relaxed text-mute">{p.formatKonten}</p>
                    </div>
                  </div>

                  {tarifRiil(p).length > 0 && (
                    <div className="mt-3 rounded-lg border border-brand/20 bg-brand/[0.04] px-3 py-2">
                      <div className="label mb-1.5 text-brand">Tarif riil akun Anda (katalog.ts)</div>
                      <div className="space-y-1">
                        {tarifRiil(p).map((k) => (
                          <div key={k.no} className="flex flex-wrap items-baseline gap-x-2 text-[10.5px]">
                            <span className="num text-mute2">#{k.no}</span>
                            <span className="text-slate-200">{k.nama}</span>
                            <span className="text-mute2">·</span>
                            <span className="num text-mute">{rp(k.harga)}</span>
                            <span className="text-mute2">@</span>
                            <span className="num font-semibold text-brand">{k.komisiPct}%</span>
                            <span className="num text-mute">= {rp(k.komisi)}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                  <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-white/[0.06] pt-3">
                    <span className="chip bg-brand/10 text-brand ring-1 ring-brand/20">
                      {penjualanUntukTarget(p)} penjualan = Rp 1 jt
                    </span>
                    <span className="text-[10.5px] text-mute2">
                      {tierMeta[p.tier].hint} · sumber: {p.sumber}
                    </span>
                    {prompts.length > 0 && (
                      <button
                        className="btn ml-auto !px-2.5 !py-1 !text-[10.5px]"
                        onClick={() => onStudio(p.id)}
                      >
                        Buka {prompts.length} prompt di Studio →
                      </button>
                    )}
                  </div>
                </div>
              )}
            </div>
          )
        })}
      </div>

      <AlertJurusan />
    </div>
  )
}

function AlertJurusan() {
  return (
    <div className="rounded-xl border border-amber/25 bg-amber/[0.06] px-4 py-3">
      <div className="text-[11.5px] font-semibold text-amber">Cara membaca skor ini</div>
      <p className="mt-1 text-[11px] leading-relaxed text-mute">
        Skor 0–100 = 40% komisi nominal · 25% kecocokan niche · 20% kekuatan bukti · 15% kemudahan produksi
        konten, dikali penalti kalau komisi per penjualan di bawah {rp(asumsi.biayaProduksiPerKonten)} (estimasi
        biaya produksi satu konten). Skor tinggi <span className="font-semibold text-slate-200">tidak</span> berarti
        produk itu pasti laku — artinya produk itu paling murah diuji dengan data yang ada sekarang.
      </p>
    </div>
  )
}

/* ================================================================= KANDIDAT */

function TabKandidat({ onStudio }: { onStudio: (sku: string) => void }) {
  const [minKomisi, setMinKomisi] = useState(5)
  const [minHarga, setMinHarga] = useState(700000)
  const [sort, setSort] = useState<'skor' | 'komisi' | 'harga'>('skor')

  const hasil = useMemo(
    () =>
      kandidatBerskor
        .filter((k) => k.komisiPct >= minKomisi && k.harga >= minHarga)
        .sort((a, b) => (sort === 'skor' ? b.skor - a.skor : sort === 'komisi' ? b.komisiRp - a.komisiRp : b.harga - a.harga)),
    [minKomisi, minHarga, sort],
  )

  return (
    <div className="space-y-4">
      <div className="rounded-xl border border-rose/25 bg-rose/[0.06] px-4 py-3">
        <div className="text-[11.5px] font-semibold text-rose">Daftar lama — sebagian angkanya benchmark</div>
        <p className="mt-1 text-[11px] leading-relaxed text-mute">
          Daftar ini dibuat sebelum tarif riil masuk. Kolom komisi di sini adalah benchmark kategori, bukan tarif
          produk. Kalau sudah ada di tab Peluang, pakai angka di sana. Daftar ini tetap disimpan supaya riwayat
          riset tidak hilang.
        </p>
      </div>

      <Panel pad>
        <div className="grid gap-4 md:grid-cols-3">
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
            <select className="input" value={minHarga} onChange={(e) => setMinHarga(parseInt(e.target.value))}>
              {[500000, 700000, 1000000, 1500000, 2000000].map((v) => (
                <option key={v} value={v}>
                  {rp(v)}
                </option>
              ))}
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
      </Panel>

      <Panel pad={false} title={`${hasil.length} kandidat lama`} sub="Skor 0–100 = 44% nilai komisi · 22% sedikit pesaing · 24% seller beriklan · 10% harga">
        <div className="scroll-x">
          <table className="w-full min-w-[880px]">
            <thead>
              <tr>
                <Th>#</Th>
                <Th>Produk</Th>
                <Th right>Harga</Th>
                <Th right>Komisi</Th>
                <Th right>Komisi/order</Th>
                <Th>Pesaing</Th>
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
                      <div className="flex items-center gap-1.5">
                        <span className="truncate text-[12.5px] font-medium">{k.nama}</span>
                        {k.terbukti && <Badge tone="info">terbukti</Badge>}
                      </div>
                      <div className="mt-0.5 text-[10.5px] text-mute2">
                        {k.kategori} · {k.catatan.length > 58 ? k.catatan.slice(0, 58) + '…' : k.catatan}
                      </div>
                    </Td>
                    <Td right>{rpShort(k.harga)}</Td>
                    <Td right className={k.komisiPct < 5 ? '!text-rose' : ''}>
                      {k.komisiPct}%
                    </Td>
                    <Td right className="!text-brand">
                      {rp(k.komisiRp)}
                    </Td>
                    <Td>
                      <Badge tone={pesaingTone[k.pesaing]}>{k.pesaing}</Badge>
                    </Td>
                    <Td right>{k.skor}</Td>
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
      </Panel>
    </div>
  )
}

/* ================================================================== RENCANA */

function TabRencana({ onStudio }: { onStudio: (sku: string) => void }) {
  const rencana = useMemo(() => produkRencana(), [])
  const komisiRata = Math.round(rencana.reduce((a, b) => a + b.komisiNominal, 0) / rencana.length)
  const cek = cekRealistis(komisiRata)
  const cekKonservatif = cekRealistis(komisiRata, 0.01, 20)
  const promptRisetCount = promptVideo.length

  return (
    <div className="space-y-4">
      {/* kapasitas */}
      <Panel
        title="Kapasitas nyata: 4 slot/hari, bukan 4 × 12 akun"
        sub={`${SLOT_MINGGUAN} slot/pekan setelah dikurangi 20% hari libur & realisasi · ${promptRisetCount} prompt siap pakai`}
      >
        <div className="grid gap-3 md:grid-cols-3">
          <div className="rounded-xl border border-white/[0.08] bg-ink-900/50 p-3">
            <div className="label">Komisi rata-rata per penjualan</div>
            <div className="num mt-1 text-[18px] font-bold text-brand">{rp(komisiRata)}</div>
            <p className="mt-1 text-[10.5px] leading-snug text-mute2">dari {rencana.length} peluang, ditimbang skor</p>
          </div>
          <div className="rounded-xl border border-white/[0.08] bg-ink-900/50 p-3">
            <div className="label">Perkiraan komisi/bulan</div>
            <div className="num mt-1 text-[18px] font-bold text-brand">{rp(cek.komisiPerBulan)}</div>
            <p className="mt-1 text-[10.5px] leading-snug text-mute2">
              skenario dasar: {cek.kontenPerBulan} konten × 60 klik × 3% konversi
            </p>
          </div>
          <div
            className={`rounded-xl border p-3 ${
              cekKonservatif.targetRp1jtTercapai
                ? 'border-brand/30 bg-brand/[0.06]'
                : 'border-amber/30 bg-amber/[0.06]'
            }`}
          >
            <div className="label">Kalau konversi cuma 1%</div>
            <div className={`num mt-1 text-[18px] font-bold ${cekKonservatif.targetRp1jtTercapai ? 'text-brand' : 'text-rose'}`}>
              {cekKonservatif.targetRp1jtTercapai ? 'masih tercapai' : 'belum tercapai'}
            </div>
            <p className="mt-1 text-[10.5px] leading-snug text-mute2">
              20 klik/konten · 1% jadi beli → {rp(cekKonservatif.komisiPerBulan)}/bulan. Masih lewat target,
              asal 70% slotnya produk inti — bukan organizer.
            </p>
          </div>
        </div>
        <div className="mt-3 grid gap-2 text-[10.5px] text-mute2 md:grid-cols-2">
          <p>
            Asumsi: {asumsi.klikPerTayangan * 100}% klik per tayangan · {asumsi.tayanganRataPerKonten} tayangan per
            konten · {asumsi.konversiKlikKeBeli * 100}% klik jadi beli · biaya produksi{' '}
            {rp(asumsi.biayaProduksiPerKonten)} per konten.
          </p>
          <p>
            Kalau konversi Anda 1% (bukan 3%), angka di atas turun jadi sepertiga. Itu sebabnya pekan 1 dipakai untuk
            mengukur, bukan mengejar.
          </p>
        </div>
      </Panel>

      {/* alokasi tier */}
      <Panel title="Alokasi slot per tier" sub="Satu tempat untuk mengubah strategi — sisanya menyesuaikan">
        <div className="space-y-2.5">
          {alokasiSlot.map((a) => {
            const isi = rencana.filter((r) => r.tier === a.tier)
            return (
              <div key={a.tier}>
                <div className="flex items-center gap-2 text-[11.5px]">
                  <Badge tone={tierMeta[a.tier].tone}>{tierMeta[a.tier].label}</Badge>
                  <span className="num font-semibold text-slate-200">{Math.round(a.porsi * 100)}% slot</span>
                  <span className="text-mute2">·</span>
                  <span className="text-mute">{isi.length} produk</span>
                  <span className="ml-auto text-[10.5px] text-mute2">{a.alasan}</span>
                </div>
                <div className="mt-1 h-[6px] overflow-hidden rounded-full bg-ink-700">
                  <div
                    className={`h-full rounded-full ${
                      a.tier === 'inti' ? 'bg-gradient-to-r from-brand to-brand-2' : a.tier === 'pendukung' ? 'bg-brand-2/70' : 'bg-mute/40'
                    }`}
                    style={{ width: `${a.porsi * 100}%` }}
                  />
                </div>
              </div>
            )
          })}
        </div>
      </Panel>

      {/* timeline 4 pekan */}
      <div className="grid gap-3 xl:grid-cols-2">
        {minggu.map((m) => (
          <div key={m.pekan} className="panel p-4">
            <div className="flex items-start gap-2">
              <div
                className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-[11px] font-bold ${
                  m.warna === 'brand'
                    ? 'bg-brand/15 text-brand'
                    : m.warna === 'brand-2'
                      ? 'bg-brand-2/15 text-brand-2'
                      : m.warna === 'amber'
                        ? 'bg-amber/15 text-amber'
                        : 'bg-violet/15 text-violet'
                }`}
              >
                {m.pekan}
              </div>
              <div className="min-w-0">
                <div className="text-[12.5px] font-semibold text-slate-100">{m.label}</div>
                <div className="text-[10.5px] text-mute2">{m.tanggal}</div>
              </div>
            </div>
            <p className="mt-2.5 text-[11.5px] leading-relaxed text-mute">{m.fokus}</p>
            <div className="mt-2.5 grid gap-1.5 text-[10.5px]">
              <div className="flex gap-1.5">
                <span className="shrink-0 font-semibold text-brand-2">Target</span>
                <span className="text-mute">{m.target}</span>
              </div>
              <div className="flex gap-1.5">
                <span className="shrink-0 font-semibold text-amber">Indikator</span>
                <span className="text-mute">{m.indikator}</span>
              </div>
            </div>
            <p className="mt-2 rounded-lg bg-white/[0.03] px-2.5 py-2 text-[10.5px] leading-relaxed text-mute2">
              {m.catatan}
            </p>
          </div>
        ))}
      </div>

      {/* tabel alokasi produk */}
      <Panel
        pad={false}
        title="Jatah slot per produk"
        sub={`${SLOT_MINGGUAN} slot/pekan dibagi menurut skor & tier — bukan dibagi rata`}
      >
        <div className="scroll-x">
          <table className="w-full min-w-[820px]">
            <thead>
              <tr>
                <Th>Produk</Th>
                <Th>Kategori</Th>
                <Th right>Komisi/order</Th>
                <Th right>Slot/pekan</Th>
                <Th>Prompt</Th>
                <Th>Aksi</Th>
              </tr>
            </thead>
            <tbody>
              {rencana.map((r) => (
                <tr key={r.id} className="group transition-colors hover:bg-white/[0.022]">
                  <Td>
                    <div className="flex items-center gap-1.5">
                      <span className="num text-[10px] text-mute2">{r.skor}</span>
                      <span className="truncate text-[12px] font-medium">{r.nama}</span>
                      <Badge tone={tierMeta[r.tier].tone}>{tierMeta[r.tier].label}</Badge>
                    </div>
                    <div className="mt-0.5 text-[10.5px] text-mute2">{r.aksi}</div>
                  </Td>
                  <Td className="!text-[11px] !text-mute">{r.kategori}</Td>
                  <Td right className="!text-brand">
                    {rp(r.komisiNominal)}
                  </Td>
                  <Td right>{r.slotMingguan}</Td>
                  <Td>
                    {r.promptId.length ? (
                      <div className="flex flex-wrap gap-1">
                        {r.promptId.map((id) => (
                          <span key={id} className="chip bg-brand/10 text-[9.5px] text-brand ring-1 ring-brand/20">
                            {id}
                          </span>
                        ))}
                      </div>
                    ) : (
                      <span className="text-[10.5px] text-mute2">belum ada</span>
                    )}
                  </Td>
                  <Td>
                    <button className="btn !px-2 !py-1 !text-[10.5px]" onClick={() => onStudio(r.id)}>
                      Studio →
                    </button>
                  </Td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Panel>

      {/* ditunda */}
      <Panel title="Sengaja tidak diprioritaskan" sub="Keputusan ini sama pentingnya dengan daftar yang dikejar">
        <div className="space-y-2">
          {ditunda.map((d) => (
            <div key={d.nama} className="flex gap-2 rounded-lg border border-white/[0.06] bg-ink-900/40 px-3 py-2">
              <span className="mt-[2px] text-[10px] text-rose">✕</span>
              <div>
                <div className="text-[11.5px] font-semibold text-slate-200">{d.nama}</div>
                <div className="text-[10.5px] leading-snug text-mute">{d.alasan}</div>
              </div>
            </div>
          ))}
        </div>
      </Panel>
    </div>
  )
}

/* =================================================================== SUMBER */

function TabSumber() {
  return (
    <div className="space-y-4">
      <Panel title="Rujukan yang dipakai" sub="Semua diakses 12 Des 2026 — bisa Anda buka sendiri untuk mengecek">
        <div className="space-y-2">
          {sumberRiset.map((s) => (
            <div key={s.judul} className="rounded-lg border border-white/[0.06] bg-ink-900/40 px-3 py-2.5">
              <div className="flex flex-wrap items-baseline gap-2">
                <span className="text-[11.5px] font-semibold text-slate-100">{s.judul}</span>
                <span className="text-[10px] text-brand-2">{s.penerbit}</span>
                <span className="text-[10px] text-mute2">{s.tanggal}</span>
              </div>
              <p className="mt-1 text-[10.5px] leading-relaxed text-mute">{s.isi}</p>
            </div>
          ))}
        </div>
      </Panel>

      <div className="grid gap-4 md:grid-cols-2">
        <Panel title="Yang TIDAK bisa saya pastikan" sub="Biar tidak dianggap lebih akurat dari kenyataan">
          <ul className="space-y-2 text-[11.5px] leading-relaxed text-mute">
            <li>
              <span className="text-rose">✕</span> Angka penjualan (GMV) per produk di pasar Indonesia — platform
              tidak mempublikasikannya, dan data pihak ketiga tidak bisa saya verifikasi.
            </li>
            <li>
              <span className="text-rose">✕</span> Tarif komisi final tiap produk. Tarif diatur seller per produk
              (1–80%); yang ada di sini adalah rentang pasar.
            </li>
            <li>
              <span className="text-rose">✕</span> Laju konversi akun Anda. Belum ada data klik keranjang yang cukup
              untuk menghitungnya.
            </li>
            <li>
              <span className="text-amber">!</span> Kategori home living masuk 5 niche teratas menurut agensi
              (Kalodata/MEA), tapi itu peringkat kategori — bukan bukti produk tunggal akan laku.
            </li>
          </ul>
        </Panel>

        <Panel title="Cara mengubah angka di halaman ini" sub="Supaya Anda tidak bergantung pada saya">
          <ol className="space-y-2 text-[11.5px] leading-relaxed text-mute">
            <li>
              <span className="font-semibold text-slate-200">1.</span> Tarif produk: buka{' '}
              <span className="font-mono text-[10.5px] text-brand-2">src/data/katalog.ts</span> — di situ angka riil
              dari screenshot Anda.
            </li>
            <li>
              <span className="font-semibold text-slate-200">2.</span> Peluang &amp; bobot skor:{' '}
              <span className="font-mono text-[10.5px] text-brand-2">src/data/risetPasar.ts</span> — ubah{' '}
              <span className="font-mono text-[10.5px]">asumsi.biayaProduksiPerKonten</span> kalau biaya produksi
              Anda berbeda.
            </li>
            <li>
              <span className="font-semibold text-slate-200">3.</span> Jadwal &amp; alokasi:{' '}
              <span className="font-mono text-[10.5px] text-brand-2">src/data/rencanaRiset.ts</span>.
            </li>
            <li>
              <span className="font-semibold text-slate-200">4.</span> Prompt:{' '}
              <span className="font-mono text-[10.5px] text-brand-2">src/data/promptsRiset.ts</span> → muncul otomatis
              di Studio Video.
            </li>
          </ol>
        </Panel>
      </div>

      <div className="rounded-xl border border-white/[0.08] bg-ink-900/40 px-4 py-3">
        <div className="text-[11.5px] font-semibold text-slate-200">Batas kejujuran data</div>
        <p className="mt-1 text-[11px] leading-relaxed text-mute">
          Dari {peluangBerskor2.length} peluang: {statistikPeluang().terverifikasi} memakai tarif riil dari akun Anda,{' '}
          {statistikPeluang().benchmark} memakai benchmark publik, dan {statistikPeluang().perluCek} masih perlu
          dibuka sama sekali. Setiap baris menyebut sumbernya. Kalau Anda membuka produk di Affiliate Center dan
          angkanya berbeda, angka Andalah yang benar — bukan angka di halaman ini.
        </p>
      </div>
    </div>
  )
}

/* ==================================================================== ALUR */

function TabAlur({
  onStudio,
  onTab,
}: {
  onStudio: (sku: string) => void
  onTab: (t: 'peluang' | 'kandidat' | 'rencana') => void
}) {
  const { baris, memuat, galat, muatUlang } = useAlur()
  const [buka, setBuka] = useState<string | null>(null)
  const [verif, setVerif] = useState<string | null>(null)
  const [pesan, setPesan] = useState<{ t: 'ok' | 'err'; m: string } | null>(null)

  const alur = useMemo(
    () =>
      bangunAlur(
        baris.map((b) => ({
          kunci: b.kunci,
          tahap: (b.tahap as AlurProduk['tahap']) ?? undefined,
          linkProduk: b.link_produk ?? null,
          hargaRiil: b.harga_riil ?? null,
          komisiRiil: b.komisi_riil ?? null,
          komisiPctRiil: b.komisi_pct_riil ?? null,
          jumlahPesaing: b.jumlah_pesaing ?? null,
          sellerIklan: b.seller_iklan ?? null,
          dicekPada: b.dicek_pada ?? null,
        })),
        [],
      ),
    [baris],
  )
  const ringkas = ringkasAlur(alur)
  const tanpaPeluang = katalogTanpaPeluang()
  const bisaTulis = sesiTulis()

  const simpanVerifikasi = async (
    a: AlurProduk,
    d: { linkProduk: string; harga: number; komisi: number; pesaing?: number; catatan?: string },
  ) => {
    if (!bisaTulis) throw new Error('Butuh PIN untuk menyimpan (menu Sambung database).')
    const pct = Number(((d.komisi / d.harga) * 100).toFixed(2))
    await simpanAlurProduk({
      kunci: a.kunci,
      tahap: a.tahap === 'peluang' ? 'dicek' : a.tahap,
      link_produk: d.linkProduk,
      harga_riil: d.harga,
      komisi_riil: d.komisi,
      komisi_pct_riil: pct,
      jumlah_pesaing: d.pesaing ?? null,
      catatan: d.catatan ?? null,
      dicek_pada: new Date().toISOString(),
    })
    await muatUlang()
    setVerif(null)
    setPesan({ t: 'ok', m: `${a.nama.slice(0, 30)} diverifikasi · tarif ${pct}% = ${rp(d.komisi)}` })
  }

  const ke = (tujuan: NonNullable<AlurProduk['langkah'][number]['ke']>, arg?: string, kunci?: string) => {
    if (tujuan === 'verifikasi' && kunci) {
      setVerif(kunci)
      setBuka(kunci)
      return
    }
    if (tujuan === 'studio' && arg) {
      onStudio(arg)
      return
    }
    if (tujuan === 'katalog') {
      window.location.hash = 'katalog'
      return
    }
    if (tujuan === 'jadwal') {
      window.location.hash = 'jadwal'
    }
  }

  return (
    <div className="space-y-4">
      {pesan && (
        <div
          className={`flex items-center gap-2 rounded-xl border px-3 py-2 text-[11.5px] ${
            pesan.t === 'ok'
              ? 'border-brand/25 bg-brand/[0.07] text-brand'
              : 'border-rose/30 bg-rose/[0.07] text-rose'
          }`}
        >
          <span>{pesan.t === 'ok' ? '✓' : '!'}</span>
          <span className="flex-1">{pesan.m}</span>
          <button className="text-mute2 hover:text-slate-200" onClick={() => setPesan(null)}>
            ✕
          </button>
        </div>
      )}

      {/* panduan */}
      <Panel
        title="Enam langkah dari peluang sampai tayang"
        sub="Setiap tahap punya satu bukti wajib — tombol berikutnya tidak muncul sebelum buktinya ada"
        right={<Badge tone={memuat ? 'mute' : galat ? 'bad' : 'ok'}>{memuat ? 'memuat…' : galat ? 'db gagal' : 'siap'}</Badge>}
      >
        <div className="grid gap-2 md:grid-cols-2 xl:grid-cols-3">
          {langkahPakai.map((l) => (
            <div key={l.no} className="rounded-xl border border-white/[0.07] bg-ink-900/40 px-3 py-2.5">
              <div className="flex items-center gap-2">
                <span className="num grid h-5 w-5 place-items-center rounded bg-brand/12 text-[10px] font-bold text-brand">
                  {l.no}
                </span>
                <span className="text-[11.5px] font-semibold text-slate-100">{l.judul}</span>
              </div>
              <div className="mt-1 text-[10px] text-brand-2">{l.di}</div>
              <div className="text-[10.5px] leading-snug text-mute">{l.hasil}</div>
              <div className="mt-1 text-[9.5px] leading-snug text-mute2">{l.catatan}</div>
              <button
                className="btn-ghost mt-2 !px-0 !py-0 !text-[10px] !text-brand-2"
                onClick={() => {
                  if (l.ke.tab && l.ke.tab !== 'alur') {
                    onTab(l.ke.tab)
                    window.scrollTo({ top: 0, behavior: 'smooth' })
                    return
                  }
                  if (l.ke.halaman === 'studio') {
                    const siap = alur.find((a) => a.sku && a.promptIds.length && a.tahap !== 'tayang')
                    if (siap?.sku) onStudio(siap.sku)
                    else setPesan({ t: 'err', m: 'Belum ada produk siap. Verifikasi dulu di tab Alur kerja.' })
                    return
                  }
                  window.location.hash = l.ke.halaman!
                }}
              >
                buka {l.ke.tab ? 'tab' : l.ke.halaman === 'studio' ? 'Studio' : l.ke.halaman} →
              </button>
            </div>
          ))}
        </div>
        <div className="mt-3 rounded-lg border border-white/[0.06] bg-ink-950/40 px-3 py-2 text-[10.5px] leading-relaxed text-mute2">
          Tidak ada langkah yang boleh dilompati. Konsekuensinya: produk yang link & tarifnya belum Anda buka
          <span className="text-slate-200"> tidak akan pernah </span>muncul di Jadwal Upload — karena tidak mungkin
          dibuat konten dari produk yang belum punya harga.
        </div>
      </Panel>

      <Panel title="Progres per tahap" sub="Angka ini jujur: yang belum dikerjakan akan tetap di kolom kiri">
        <ProgresTahap alur={alur} />
        <div className="mt-3 flex flex-wrap items-center gap-2 text-[11px]">
          <span className="text-mute">
            <span className="num font-bold text-slate-100">{ringkas.selesai}</span> dari {ringkas.total} produk sudah tayang
          </span>
          <span className="text-mute2">·</span>
          <span className="text-amber">
            {ringkas.intiTertinggal.length} produk tier inti belum tayang
          </span>
          {galat && (
            <>
              <span className="text-mute2">·</span>
              <span className="text-rose">{pesanError(galat)}</span>
            </>
          )}
        </div>
      </Panel>

      {/* daftar produk */}
      <div className="space-y-2">
        {alur.map((a) => {
          const terbuka = buka === a.kunci
          return (
            <div key={a.kunci} className="panel overflow-hidden">
              <button
                onClick={() => setBuka(terbuka ? null : a.kunci)}
                className="w-full px-4 py-3 text-left transition-colors hover:bg-white/[0.022]"
              >
                <div className="flex flex-wrap items-center gap-2">
                  <span className="num text-[13px] font-bold text-brand">{a.skor}</span>
                  <span className="text-[12px] font-semibold text-slate-100">{a.nama}</span>
                  <TahapChip tahap={a.tahap} />
                  {a.kejanggalan?.map((k) => (
                    <Badge key={k} tone="bad">
                      {k}
                    </Badge>
                  ))}
                  <span className="ml-auto text-[10px] text-mute2">{terbuka ? '▲' : '▼'}</span>
                </div>
                <div className="mt-1.5">
                  <TahapBar tahap={a.tahap} />
                </div>
                <div className="mt-1.5">
                  <TarifRingkas alur={a} />
                </div>
              </button>

              {terbuka && (
                <div className="space-y-3 border-t border-white/[0.06] px-4 py-3">
                  <LangkahList alur={a} onKe={ke} />

                  {verif === a.kunci && (
                    <FormVerifikasi
                      alur={a}
                      simpan={(d) => simpanVerifikasi(a, d)}
                      onSelesai={() => setPesan({ t: 'ok', m: 'Verifikasi tersimpan.' })}
                    />
                  )}

                  <div className="flex flex-wrap gap-2 border-t border-white/[0.06] pt-2.5">
                    {a.sku && (
                      <button className="btn !px-2.5 !py-1 !text-[10.5px]" onClick={() => onStudio(a.sku!)}>
                        Buka {a.promptIds.length} prompt →
                      </button>
                    )}
                    <button
                      className="btn !px-2.5 !py-1 !text-[10.5px]"
                      onClick={() => {
                        window.location.hash = 'katalog'
                      }}
                    >
                      Buka katalog
                    </button>
                    <button
                      className="btn !px-2.5 !py-1 !text-[10.5px]"
                      onClick={() => {
                        window.location.hash = 'jadwal'
                      }}
                    >
                      Ambil slot di jadwal
                    </button>
                    {!a.linkProduk && (
                      <span className="self-center text-[10px] text-amber">
                        Link produk belum ada — isi lewat “Verifikasi”
                      </span>
                    )}
                  </div>
                </div>
              )}
            </div>
          )
        })}
      </div>

      <Panel
        title={`Audit: ${tanpaPeluang.length} produk katalog tanpa peluang riset`}
        sub="Bukan kesalahan — tapi tidak akan masuk jadwal wajib sampai dimasukkan ke riset"
      >
        <div className="flex flex-wrap gap-1.5">
          {tanpaPeluang.map((k) => (
            <span key={k.no} className="chip bg-white/[0.04] text-[10px] text-mute ring-1 ring-white/10">
              #{k.no} {k.nama.slice(0, 26)} · {k.komisiPct}%
            </span>
          ))}
        </div>
        <p className="mt-2 text-[10.5px] leading-relaxed text-mute2">
          Produk ini sudah punya tarif riil (dari screenshot) tapi belum terhubung ke peluang mana pun. Kalau Anda mau
          memakainya di jadwal, tambahkan sebagai peluang baru di <span className="font-mono">risetPasar.ts</span> dan
          pasangkan SKU-nya di <span className="font-mono">alurProduk.ts</span>.
        </p>
      </Panel>
    </div>
  )
}
