import { useEffect, useState } from 'react'
import {
  aliran,
  eventTotal,
  gmvProduk,
  mcuci,
  reward30,
  reward30Total,
  totalKonten,
  totalTayangan,
  totalUnit,
} from './data/seed'
import { useData } from './lib/data'
import { peluangBerskor2 } from './data/risetPasar'
import { katalog } from './data/katalog'
import { promptVideo } from './data/prompts'
import { nf, rp, rpShort } from './lib/format'
import { Alert, Badge, Bar, Kpi, Panel, Sparkline, Td, Th } from './components/ui'
import SambungDb from './components/SambungDb'
import Ringkasan from './pages/Ringkasan'
import Pendapatan from './pages/Pendapatan'
import RisetProduk from './pages/RisetProduk'
import StudioVideo from './pages/StudioVideo'
import InputData from './pages/InputData'
import Konten from './pages/Konten'
import Katalog from './pages/Katalog'
import Jadwal from './pages/Jadwal'
import DataRiil from './pages/DataRiil'

type Page = 'ringkasan' | 'pendapatan' | 'riil' | 'riset' | 'katalog' | 'studio' | 'jadwal' | 'input' | 'konten'

const nav: { id: Page; label: string; icon: string; badge?: string }[] = [
  { id: 'ringkasan', label: 'Ringkasan', icon: 'grid' },
  { id: 'pendapatan', label: 'Pendapatan', icon: 'wallet' },
  { id: 'riil', label: 'Data Riil', icon: 'chart', badge: '148 order' },
  { id: 'riset', label: 'Riset Produk', icon: 'search', badge: `${peluangBerskor2.filter((p) => p.tier === 'inti').length} inti` },
  { id: 'katalog', label: 'Katalog & Tarif', icon: 'tag', badge: `${katalog.length}` },
  { id: 'studio', label: 'Studio Video', icon: 'film', badge: `${promptVideo.length}` },
  { id: 'jadwal', label: 'Jadwal Upload', icon: 'calendar', badge: '4/hari' },
  { id: 'input', label: 'Input Data', icon: 'input', badge: '2 mnt' },
  { id: 'konten', label: 'Arsip Konten', icon: 'layers' },
]

const icons: Record<string, JSX.Element> = {
  grid: (
    <>
      <rect x="3" y="3" width="7" height="7" rx="2" />
      <rect x="14" y="3" width="7" height="7" rx="2" />
      <rect x="3" y="14" width="7" height="7" rx="2" />
      <rect x="14" y="14" width="7" height="7" rx="2" />
    </>
  ),
  wallet: (
    <>
      <path d="M3 7.5A2.5 2.5 0 0 1 5.5 5H18a3 3 0 0 1 3 3v9a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3z" />
      <path d="M16 12.5h2.5" />
    </>
  ),
  search: (
    <>
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" />
    </>
  ),
  film: (
    <>
      <rect x="3" y="4" width="18" height="16" rx="2.5" />
      <path d="M8 4v16M16 4v16M3 12h18M3 8h5M3 16h5M16 8h5M16 16h5" />
    </>
  ),
  input: (
    <>
      <rect x="2.5" y="5" width="19" height="14" rx="2.5" />
      <path d="M7 9.5h3M7 13h6M7 16.5h2" />
      <path d="M14.5 15.5h4" />
    </>
  ),
  layers: (
    <>
      <path d="m12 3 9 5-9 5-9-5z" />
      <path d="m3 13 9 5 9-5" />
    </>
  ),
  tag: (
    <>
      <path d="M20.6 12.6 12.9 20.3a2 2 0 0 1-2.8 0l-6.4-6.4a2 2 0 0 1-.6-1.5l.3-6.1a2 2 0 0 1 1.9-1.9l6.1-.3a2 2 0 0 1 1.5.6l6.4 6.4a2 2 0 0 1 .3 2.1z" />
      <path d="M8.5 8.5h.01" />
    </>
  ),
  chart: (
    <>
      <path d="M4 20V10M10 20V4M16 20v-7M22 20H2" />
    </>
  ),
  calendar: (
    <>
      <rect x="3" y="5" width="18" height="16" rx="2.5" />
      <path d="M8 3v4M16 3v4M3 10h18" />
      <path d="M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01" />
    </>
  ),
}

export default function App() {
  const { status, reward, aliran: aliranDb, pesan } = useData()
  const [page, setPage] = useState<Page>('ringkasan')
  const [open, setOpen] = useState(false)
  const [focusSku, setFocusSku] = useState<string>('k05')
  const [dbPanel, setDbPanel] = useState(false)

  useEffect(() => {
    const baca = () => {
      // hash boleh membawa argumen: #studio/k18 → halaman studio, produk k18
      const [id, arg] = window.location.hash.replace('#', '').split('/')
      if (!nav.some((n) => n.id === id)) return
      setPage(id as Page)
      if (id === 'studio' && arg) setFocusSku(arg)
    }
    baca()
    // halaman lain mengubah hash untuk pindah menu (mis. Alur → Katalog),
    // jadi perubahan hash harus didengarkan, bukan hanya dibaca sekali.
    window.addEventListener('hashchange', baca)
    return () => window.removeEventListener('hashchange', baca)
  }, [])

  const go = (p: Page) => {
    setPage(p)
    setOpen(false)
    window.location.hash = p
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const bukaStudio = (sku: string) => {
    setFocusSku(sku)
    go('studio')
  }

  const hariTerisi = new Set(reward.map((d) => d.d)).size
  const kelengkapan = Math.round((Math.min(hariTerisi, 30) / 30) * 100)
  const aliranAktif = aliranDb.filter((a) => a.aktif).length
  const navTampil = nav.map((n) =>
    n.id === 'pendapatan' ? { ...n, badge: `${aliranAktif}/10` } : n,
  )

  return (
    <div className="min-h-screen lg:grid lg:grid-cols-[248px_1fr]">
      {/* ---------------- SIDEBAR ---------------- */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 w-[248px] border-r border-white/[0.07] bg-ink-900/95 backdrop-blur-xl transition-transform lg:static lg:translate-x-0 ${
          open ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex h-full flex-col">
          <div className="flex items-center gap-2.5 px-4 py-4">
            <div className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-brand to-brand-2 text-[13px] font-extrabold text-[#04140d] shadow-lg shadow-brand/20">
              KO
            </div>
            <div className="leading-tight">
              <div className="font-display text-[14px] font-semibold tracking-tight">KontenOps</div>
              <div className="text-[10px] font-medium uppercase tracking-[0.12em] text-mute2">Nofiati Ayu</div>
            </div>
            <button
              onClick={() => setOpen(false)}
              className="ml-auto text-mute lg:hidden"
              aria-label="Tutup menu"
            >
              ✕
            </button>
          </div>

          <nav className="mt-1 flex-1 space-y-0.5 px-2">
            <div className="label px-2.5 pb-1.5 pt-3">Ringkasan</div>
            {navTampil.slice(0, 2).map((n) => (
              <NavItem key={n.id} n={n} active={page === n.id} onClick={() => go(n.id)} />
            ))}
            <div className="label px-2.5 pb-1.5 pt-3">Kerja Harian</div>
            {navTampil.slice(2, 6).map((n) => (
              <NavItem key={n.id} n={n} active={page === n.id} onClick={() => go(n.id)} />
            ))}
            <div className="label px-2.5 pb-1.5 pt-3">Eksekusi</div>
            {navTampil.slice(6).map((n) => (
              <NavItem key={n.id} n={n} active={page === n.id} onClick={() => go(n.id)} />
            ))}
          </nav>

          <div className="m-3 rounded-xl border border-white/[0.07] bg-ink-850/60 p-3">
            <div className="flex items-center justify-between">
              <span className="label">Kelengkapan data</span>
              <span className="num text-[11px] font-bold text-amber">{kelengkapan}%</span>
            </div>
            <div className="mt-2 h-[4px] overflow-hidden rounded-full bg-ink-700">
              <div className="h-full rounded-full bg-gradient-to-r from-amber to-brand" style={{ width: `${kelengkapan}%` }} />
            </div>
            <p className="mt-2 text-[10.5px] leading-snug text-mute2">
              {hariTerisi}/30 hari terisi · {status === 'siap' ? 'tersimpan di database' : 'hanya TikTok Affiliate (PC)'}
            </p>
          </div>
        </div>
      </aside>

      {open && <div className="fixed inset-0 z-30 bg-black/60 lg:hidden" onClick={() => setOpen(false)} />}

      {/* ---------------- MAIN ---------------- */}
      <div className="min-w-0">
        <header className="sticky top-0 z-20 border-b border-white/[0.06] bg-ink-950/80 px-4 py-2.5 backdrop-blur-xl lg:px-6">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setOpen(true)}
              className="btn !px-2.5 !py-1.5 lg:hidden"
              aria-label="Buka menu"
            >
              ☰
            </button>
            <div className="hidden items-center gap-2 text-[11.5px] text-mute2 sm:flex">
              <span className="text-mute">Workspace</span>
              <span className="text-mute2">/</span>
              <span className="font-semibold text-slate-200">{nav.find((n) => n.id === page)?.label}</span>
            </div>
            <div className="ml-auto flex items-center gap-2">
              <button
                onClick={() => setDbPanel(true)}
                className={`hidden items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-[10.5px] font-semibold transition sm:flex ${
                  status === 'siap'
                    ? 'border-brand/20 bg-brand/[0.07] text-brand hover:bg-brand/[0.13]'
                    : status === 'gagal'
                      ? 'border-amber/25 bg-amber/[0.07] text-amber hover:bg-amber/[0.13]'
                      : 'border-white/10 bg-white/[0.03] text-mute hover:text-slate-200'
                }`}
                title={pesan ?? (status === 'siap' ? 'Data dibaca dari Supabase · klik untuk ubah' : 'Belum tersambung · klik untuk menghubungkan')}
              >
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    status === 'siap' ? 'bg-brand' : status === 'gagal' ? 'bg-amber' : 'bg-mute2'
                  }`}
                />
                {status === 'siap'
                  ? 'Tersimpan permanen'
                  : status === 'lokal'
                    ? 'Hubungkan database'
                    : status === 'memuat'
                      ? 'Memuat…'
                      : 'Gagal · pakai data lampiran'}
              </button>
              <button className="btn btn-primary !py-1.5 !text-[11.5px]" onClick={() => go('input')}>
                + Input cepat
              </button>
              <div className="grid h-7 w-7 place-items-center rounded-full bg-gradient-to-br from-violet to-brand-2 text-[11px] font-bold text-ink-950">
                NA
              </div>
            </div>
          </div>
        </header>

        <main className="px-4 py-5 lg:px-6 lg:py-6">
          {page === 'ringkasan' && <Ringkasan onGo={go} onStudio={bukaStudio} />}
          {page === 'pendapatan' && <Pendapatan />}
          {page === 'riil' && <DataRiil />}
          {page === 'riset' && <RisetProduk onStudio={bukaStudio} />}
          {page === 'katalog' && <Katalog />}
          {page === 'studio' && <StudioVideo focusSku={focusSku} />}
          {page === 'jadwal' && <Jadwal onStudio={bukaStudio} />}
          {page === 'input' && <InputData />}
          {page === 'konten' && <Konten />}
        </main>
      </div>

      {dbPanel && <SambungDb onTutup={() => setDbPanel(false)} />}
    </div>
  )
}

function NavItem({
  n,
  active,
  onClick,
}: {
  n: { id: Page; label: string; icon: string; badge?: string }
  active: boolean
  onClick: () => void
}) {
  return (
    <button
      onClick={onClick}
      className={`group flex w-full items-center gap-2.5 rounded-xl px-2.5 py-2 text-[12.5px] font-medium transition ${
        active
          ? 'bg-brand/[0.12] text-brand ring-1 ring-brand/25'
          : 'text-mute hover:bg-white/[0.045] hover:text-slate-200'
      }`}
    >
      <svg
        viewBox="0 0 24 24"
        className="h-4 w-4 shrink-0"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {icons[n.icon]}
      </svg>
      <span className="truncate">{n.label}</span>
      {n.badge && (
        <span
          className={`num ml-auto rounded-md px-1.5 py-[1px] text-[9.5px] font-bold ${
            active ? 'bg-brand/20 text-brand' : 'bg-white/[0.07] text-mute'
          }`}
        >
          {n.badge}
        </span>
      )}
    </button>
  )
}

/* diekspor ulang agar halaman lain memakai angka yang sama */
export const shared = {
  reward30Total,
  eventTotal,
  gmv: gmvProduk.reduce((s, p) => s + p.gmv, 0),
  unit: totalUnit,
  tayangan: totalTayangan,
  konten: totalKonten,
  mcuci,
  aliran,
  reward30,
  peta: { rp, rpShort, nf },
  ui: { Alert, Badge, Bar, Kpi, Panel, Sparkline, Td, Th },
}
export const _shared = shared
