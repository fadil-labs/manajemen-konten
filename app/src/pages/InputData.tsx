import { useEffect, useMemo, useRef, useState } from 'react'
import { rp } from '../lib/format'
import { useData } from '../lib/data'
import { muatKatalogOcr, muatProdukRingkas, simpanGmv, simpanKatalogOcr, simpanReward, type BarisTabel, type KatalogOcrRow } from '../lib/repo'
import { dbAktif, pesanError } from '../lib/db'
import { Badge, Panel, Td, Th } from '../components/ui'
import SambungDb from '../components/SambungDb'
import GerbangTulis, { StatusTulis } from '../components/GerbangTulis'
import { ocrGambar, uraiOcr, type ProdukRingkas } from '../lib/ocr'
import { sesiTulis } from '../lib/tulis'
import { tanggalLokal } from '../lib/jadwal'

interface Baris {
  mentah: string
  nama: string
  gmv: number | null
  unit: number | null
  sku?: string
  yakin: boolean
}

const contoh = `Xiaomi TV A Pro 55 2026 | Layar 4K ...\tRp 5,2jt\t1
Xiaomi TV A 43" FHD 2026 ...\tRp 2,7jt\t1
COOCAA 32 inch HD Smart LED TV ...\tRp 1,7jt\t1
SOSEKI Transparan Soy Milk Maker ...\tRp 675,4K\t1
[Set] [Super Creators] HAN RIVER 4-in-1 ...\tRp 497,4K\t2`

/** ubah "Rp 5,2jt" / "5.200.000" / "675,4K" jadi angka */
function parseRupiah(s: string): number | null {
  const t = s.replace(/rp/gi, '').trim().toLowerCase().replace(/\s/g, '')
  if (!t) return null
  const m = t.match(/^([\d.,]+)(jt|juta|k|rb|ribu)?$/)
  if (!m) return null
  let num = m[1]
  const suf = m[2]
  if (suf === 'jt' || suf === 'juta') {
    num = num.replace(/\./g, '').replace(',', '.')
    return Math.round(parseFloat(num) * 1_000_000)
  }
  if (suf === 'k' || suf === 'rb' || suf === 'ribu') {
    num = num.replace(/\./g, '').replace(',', '.')
    return Math.round(parseFloat(num) * 1_000)
  }
  // tanpa sufiks: 5.200.000 (titik = ribuan) atau 5,2 (koma = desimal)
  if (/^\d{1,3}(\.\d{3})+$/.test(num)) return parseInt(num.replace(/\./g, ''), 10)
  if (num.includes(',') && !num.includes('.')) return Math.round(parseFloat(num.replace(',', '.')))
  return parseInt(num.replace(/[.,]/g, ''), 10)
}

function cocokkan(nama: string): string | undefined {
  const n = nama.toLowerCase()
  const kunci: [string, string][] = [
    ['xiaomi tv a pro 55', 'TV-XM-55'],
    ['tv a pro 55', 'TV-XM-55'],
    ['xiaomi tv a 43', 'TV-XM-43'],
    ['tv a 43', 'TV-XM-43'],
    ['coocaa', 'TV-CC-32'],
    ['soseki', 'SOSEKI-SOY-10'],
    ['han river', 'SET-HR-4IN1'],
  ]
  for (const [k, sku] of kunci) if (n.includes(k)) return sku
  return undefined
}

function urai(teks: string): Baris[] {
  return teks
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean)
    .map((l) => {
      const parts = l.includes('\t') ? l.split('\t') : l.split(/\s{2,}|\s\|\s|\|/)
      const bersih = parts.map((p) => p.trim()).filter(Boolean)
      const angka = bersih.map(parseRupiah).filter((x): x is number => x !== null)
      const gmv = angka.find((x) => x >= 10000) ?? null
      const unit = angka.find((x) => x < 10000 && x > 0) ?? null
      const nama = bersih[0]?.replace(/\s*\.\.\.$/, '').replace(/\s*\|.*$/, '') ?? l
      const sku = cocokkan(nama)
      return { mentah: l, nama, gmv, unit, sku, yakin: Boolean(sku && gmv) }
    })
}

export default function InputData() {
  const { reward: reward30, gmv: gmvProduk, status, muatUlang } = useData()
  const [teks, setTeks] = useState('')
  const [hasil, setHasil] = useState<Baris[]>([])
  const [tersimpan, setTersimpan] = useState<string[]>([])
  const [tab, setTab] = useState<'tempel' | 'manual' | 'reward' | 'katalog'>('tempel')

  const [manual, setManual] = useState({ produk: 'TV-XM-55', gmv: '', unit: '1' })
  const [reward, setReward] = useState({ tanggal: '2026-12-12', jumlah: '', jenis: 'biasa' })

  const [simpanStatus, setSimpanStatus] = useState<{ t: 'ok' | 'err' | 'proses'; m: string } | null>(null)
  const [dbPanel, setDbPanel] = useState(false)
  const [bolehTulis, setBolehTulis] = useState(() => sesiTulis())
  const [ocrProgres, setOcrProgres] = useState<{ pesan: string; persen: number } | null>(null)
  const [ocrHasil, setOcrHasil] = useState<BarisTabel[]>([])
  const [ocrYakin, setOcrYakin] = useState(0)
  const [riwayatOcr, setRiwayatOcr] = useState<KatalogOcrRow[]>([])
  const [produkDb, setProdukDb] = useState<ProdukRingkas[]>([])
  const [ocrInfo, setOcrInfo] = useState<string | null>(null)
  const [seret, setSeret] = useState(false)
  const inputGambar = useRef<HTMLInputElement>(null)

  const terisi = useMemo(() => new Set(reward30.map((d) => d.d)).size, [reward30])
  const hariIni = tanggalLokal()

  // Ctrl+V: kalau clipboard berisi gambar (hasil Snipping Tool / Shift+Win+S),
  // langsung jalankan OCR tanpa harus menyimpan berkas dulu
  useEffect(() => {
    const tangkap = (e: ClipboardEvent) => {
      const item = [...(e.clipboardData?.items ?? [])].find((i) => i.type.startsWith('image/'))
      if (!item) return
      const berkas = item.getAsFile()
      if (!berkas) return
      e.preventDefault()
      void jalankanOcr(berkas)
    }
    window.addEventListener('paste', tangkap)
    return () => window.removeEventListener('paste', tangkap)
  })

  // produk database untuk mencocokkan OCR (fallback: produk yang tampil di halaman ini)
  useEffect(() => {
    let batal = false
    void (async () => {
      try {
        const p = await muatProdukRingkas()
        if (!batal && p.length) setProdukDb(p)
      } catch {
        /* offline: pakai fallback di bawah */
      }
    })()
    return () => {
      batal = true
    }
  }, [])

  const produkAcuan = useMemo<ProdukRingkas[]>(
    () =>
      produkDb.length
        ? produkDb
        : gmvProduk.map((p) => ({
            id: p.id ?? p.sku,
            sku: p.sku,
            nama: p.nama,
            harga: 0,
            komisiPct: p.komisiPct,
          })),
    [produkDb, gmvProduk],
  )


  const jalankan = (isi: string) => setHasil(urai(isi))

  const jalankanOcr = async (berkas: File) => {
    if (!berkas.type.startsWith('image/')) {
      setSimpanStatus({ t: 'err', m: 'Berkas harus berupa gambar (PNG/JPG).' })
      return
    }
    setSimpanStatus(null)
    setOcrHasil([])
    setOcrYakin(0)
    setOcrInfo(null)
    setOcrProgres({ pesan: 'Menyiapkan gambar…', persen: 2 })
    try {
      const hasil = await ocrGambar(berkas, (pesan, persen) => setOcrProgres({ pesan, persen: persen ?? 0 }))
      const baris = uraiOcr(hasil.teks, produkAcuan)
      setOcrHasil(baris)
      setOcrYakin(hasil.yakin)
      const tertaut = baris.filter((b) => b.produkId).length
      setOcrInfo(
        baris.length
          ? `${baris.length} baris terbaca (${tertaut} otomatis tertaut ke produk) · keyakinan OCR ${hasil.yakin}% · gambar ${hasil.skala}× — periksa harga di tab Katalog OCR`
          : 'Tidak ada baris harga yang terbaca. Coba screenshot lebih besar/tajam, atau tempel tabelnya manual.',
      )
      // teks mentah tetap disimpan di kotak tempel untuk diperiksa, tapi
      // alur utamanya pindah ke tab katalog (harga & komisi, bukan GMV)
      setTeks(hasil.teks)
      setTab('katalog')
    } catch (e) {
      setSimpanStatus({ t: 'err', m: `OCR gagal: ${e instanceof Error ? e.message : String(e)}` })
    } finally {
      setOcrProgres(null)
    }
  }

  const ubahBaris = (i: number, patch: Partial<BarisTabel>) =>
    setOcrHasil((b) => b.map((x, j) => (j === i ? { ...x, ...patch } : x)))

  const pilihProduk = (i: number, produkId: string) => {
    const p = produkAcuan.find((x) => x.id === produkId)
    setOcrHasil((b) =>
      b.map((x, j) =>
        j === i
          ? { ...x, produkId: p?.id, sku: p?.sku, skor: p ? 1 : undefined }
          : x,
      ),
    )
  }

  const muatRiwayat = async () => {
    try {
      setRiwayatOcr(await muatKatalogOcr())
    } catch (e) {
      setSimpanStatus({ t: 'err', m: `Riwayat gagal dimuat: ${pesanError(e)}` })
    }
  }

  const simpanOcr = async () => {
    const siap = ocrHasil.filter((h) => h.harga && h.harga > 0)
    if (!siap.length) {
      setSimpanStatus({ t: 'err', m: 'Tidak ada baris dengan harga terbaca.' })
      return
    }
    if (!dbAktif()) {
      setSimpanStatus({ t: 'err', m: 'Database belum terhubung — hasil OCR belum bisa disimpan permanen.' })
      return
    }
    setSimpanStatus({ t: 'proses', m: `Menyimpan ${siap.length} baris riset…` })
    try {
      const n = await simpanKatalogOcr(siap, { yakin: ocrYakin })
      await muatRiwayat()
      setSimpanStatus({
        t: 'ok',
        m: `${n} baris tarif tersimpan ke tabel riset katalog_ocr · ${siap.filter((x) => x.produkId).length} tertaut ke produk database.`,
      })
    } catch (e) {
      setSimpanStatus({ t: 'err', m: pesanError(e) })
    }
  }

  const simpan = async () => {
    const siap = hasil.filter((h) => h.gmv && h.gmv > 0)
    if (!siap.length) {
      setSimpanStatus({ t: 'err', m: 'Belum ada baris dengan GMV. Periksa pemisah kolom.' })
      return
    }
    setSimpanStatus({ t: 'proses', m: `Menyimpan ${siap.length} baris…` })
    try {
      if (!dbAktif()) {
        setTersimpan((s) => [...new Set([...s, ...siap.map((h) => h.sku ?? h.nama)])])
        setSimpanStatus({
          t: 'err',
          m: `${siap.length} baris hanya disimpan di sesi ini — database belum terhubung.`,
        })
        return
      }
      const n = await simpanGmv(
        siap.map((h, i) => ({
          tanggal: hariIni,
          produkId: h.sku ?? `baru-${Date.now()}-${i}`,
          nama: h.nama,
          gmv: h.gmv!,
          unit: h.unit ?? 1,
          baru: !h.sku,
        })),
      )
      setTersimpan((s) => [...new Set([...s, ...siap.map((h) => h.sku ?? h.nama)])])
      await muatUlang()
      setSimpanStatus({ t: 'ok', m: `${n} baris tersimpan permanen di database (${hariIni}).` })
      setHasil([])
      setTeks('')
    } catch (e) {
      setSimpanStatus({ t: 'err', m: pesanError(e) })
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-end gap-3">
        <div>
          <h1 className="text-[22px] font-semibold tracking-tight">Input Data</h1>
          <p className="mt-0.5 text-[12.5px] text-mute">
            Hanya dari TikTok Affiliate · akses PC · ± 2,5 menit/hari
          </p>
        </div>
        <div className="ml-auto flex flex-wrap items-center gap-2">
          <Badge tone={terisi >= 25 ? 'ok' : 'warn'}>{terisi}/30 hari terisi</Badge>
          {tersimpan.length > 0 && <Badge tone="info">{tersimpan.length} baris diperbarui</Badge>}
          <button
            onClick={() => setDbPanel(true)}
            className={`flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-[10.5px] font-semibold transition ${
              status === 'siap'
                ? 'border-brand/25 bg-brand/[0.07] text-brand hover:bg-brand/[0.12]'
                : 'border-amber/30 bg-amber/[0.08] text-amber hover:bg-amber/[0.14]'
            }`}
          >
            <span className={`h-1.5 w-1.5 rounded-full ${status === 'siap' ? 'bg-brand' : 'bg-amber'}`} />
            {status === 'siap' ? 'Tersimpan permanen' : 'Belum tersambung'}
          </button>
        </div>
      </div>

      {simpanStatus && (
        <div
          className={`flex items-start gap-2 rounded-xl border px-3 py-2 text-[11.5px] leading-relaxed ${
            simpanStatus.t === 'ok'
              ? 'border-brand/25 bg-brand/[0.07] text-brand'
              : simpanStatus.t === 'err'
                ? 'border-amber/30 bg-amber/[0.07] text-amber'
                : 'border-white/10 bg-white/[0.03] text-mute'
          }`}
        >
          <span>{simpanStatus.t === 'ok' ? '✓' : simpanStatus.t === 'err' ? '!' : '⋯'}</span>
          <span className="flex-1">{simpanStatus.m}</span>
          <button className="text-mute2 hover:text-slate-200" onClick={() => setSimpanStatus(null)}>
            ✕
          </button>
        </div>
      )}

      {dbPanel && <SambungDb onTutup={() => setDbPanel(false)} />}

      {/* status */}
      <div className="grid gap-3 sm:grid-cols-3">
        {[
          { l: 'Kelengkapan 30 hari', v: `${Math.round((terisi / 30) * 100)}%`, s: `${30 - terisi} hari kosong`, t: 'amber' },
          { l: 'Ritual harian', v: '2,5 mnt', s: '4 tempelan + 1 klik status', t: 'brand' },
          { l: 'Baris per hari', v: '~15', s: 'tidak butuh otomasi', t: 'brand-2' },
        ].map((x) => (
          <div key={x.l} className="panel p-3.5">
            <div className="label">{x.l}</div>
            <div className={`num mt-1.5 text-[20px] font-bold ${x.t === 'amber' ? 'text-amber' : x.t === 'brand' ? 'text-brand' : 'text-brand-2'}`}>
              {x.v}
            </div>
            <div className="mt-0.5 text-[10.5px] text-mute2">{x.s}</div>
          </div>
        ))}
      </div>

      {dbAktif() ? (
        bolehTulis ? (
          <div className="flex justify-end">
            <StatusTulis onChange={() => setBolehTulis(sesiTulis())} />
          </div>
        ) : (
          <GerbangTulis onBuka={() => setBolehTulis(true)} />
        )
      ) : (
        <div className="rounded-2xl border border-white/[0.08] bg-white/[0.02] px-4 py-3.5">
          <div className="text-[12.5px] font-semibold">Database belum terhubung</div>
          <p className="mt-0.5 text-[11px] leading-relaxed text-mute">
            Tanpa database, input hanya bertahan selama halaman terbuka. Hubungkan Supabase supaya data
            tersimpan permanen dan bisa dibuka dari PC lain.
          </p>
          <button className="btn btn-primary mt-2.5 !py-1.5 !text-[11px]" onClick={() => setDbPanel(true)}>
            Hubungkan database
          </button>
        </div>
      )}

      <div className="grid gap-4 md:grid-cols-3">
        <div className="md:col-span-2">
        <Panel
          title="OCR screenshot"
          sub="Jalan di browser · gambar tidak diunggah ke mana pun"
          right={ocrProgres ? <Badge tone="info">{ocrProgres.persen}%</Badge> : undefined}
        >
          <input
            ref={inputGambar}
            type="file"
            accept="image/png,image/jpeg,image/webp"
            className="hidden"
            onChange={(e) => {
              const f = e.target.files?.[0]
              if (f) void jalankanOcr(f)
              e.target.value = ''
            }}
          />
          <div
            role="button"
            tabIndex={0}
            onClick={() => inputGambar.current?.click()}
            onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && inputGambar.current?.click()}
            onDragOver={(e) => {
              e.preventDefault()
              setSeret(true)
            }}
            onDragLeave={() => setSeret(false)}
            onDrop={(e) => {
              e.preventDefault()
              setSeret(false)
              const f = e.dataTransfer.files?.[0]
              if (f) void jalankanOcr(f)
            }}
            className={`cursor-pointer rounded-xl border-2 border-dashed px-3 py-6 text-center transition ${
              seret ? 'border-brand/50 bg-brand/[0.07]' : 'border-white/12 hover:border-brand/35 hover:bg-white/[0.02]'
            }`}
          >
            <div className="text-[18px] opacity-50">⬆</div>
            <div className="mt-1 text-[11px] text-slate-300">
              {ocrProgres ? ocrProgres.pesan : 'Letakkan screenshot di sini'}
            </div>
            <div className="mt-0.5 text-[10px] text-mute2">
              {ocrProgres ? 'jangan tutup halaman' : 'atau klik untuk pilih file · PNG/JPG'}
            </div>
          </div>
          {ocrProgres && (
            <div className="mt-2 h-[4px] overflow-hidden rounded-full bg-ink-700">
              <div
                className="h-full rounded-full bg-gradient-to-r from-brand-2 to-brand transition-all"
                style={{ width: `${ocrProgres.persen}%` }}
              />
            </div>
          )}
          {ocrInfo && (
            <p className="mt-2 rounded-lg border border-brand/20 bg-brand/[0.05] px-2.5 py-2 text-[10.5px] leading-relaxed text-brand/90">
              {ocrInfo}
            </p>
          )}
          {ocrHasil && ocrHasil.length > 0 && (
            <div className="mt-2 space-y-1">
              {ocrHasil.slice(0, 4).map((h, i) => (
                <div key={i} className="flex items-center gap-2 text-[10.5px]">
                  <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${h.sku ? 'bg-brand' : 'bg-amber'}`} />
                  <span className="min-w-0 flex-1 truncate text-mute">{h.nama}</span>
                  <span className="num shrink-0 text-slate-300">{h.harga ? rp(h.harga) : '—'}</span>
                </div>
              ))}
              {ocrHasil.length > 4 && (
                <div className="text-[10px] text-mute2">+{ocrHasil.length - 4} baris lain — lihat tab Katalog OCR</div>
              )}
            </div>
          )}
          <p className="mt-2 text-[10.5px] leading-relaxed text-amber/80">
            ⚠ Angka Rp &amp; titik ribuan rawan salah baca. {ocrHasil && ocrHasil.length === 0
              ? 'Tidak ada baris terbaca — coba screenshot yang lebih besar atau lebih tajam.'
              : 'Hasil OCR selalu masuk mode koreksi sebelum disimpan.'}
          </p>
        </Panel>
        </div>
        <Panel title="Cara pakai OCR" sub="Satu menit, tanpa pasang apa pun">
          <ol className="space-y-1.5 text-[11.3px] leading-relaxed text-mute">
            <li>1. Di TikTok Affiliate (PC) buka <span className="text-slate-200">Produk → Produk show</span>.</li>
            <li>2. Screenshot tabelnya — satu gambar per layar, boleh di-scroll.</li>
            <li>3. Letakkan gambar di panel kiri, atau Ctrl+V kalau sudah disalin.</li>
            <li>4. Periksa harga di tab <span className="text-slate-200">Katalog OCR</span>, lalu simpan.</li>
          </ol>
          <p className="mt-2 rounded-lg border border-white/[0.08] bg-white/[0.02] px-2.5 py-2 text-[10.5px] leading-relaxed text-mute2">
            Akurasi bergantung ukuran gambar. Uji kami: lebar ≥1000 px terbaca hampir semua baris,
            di bawah 900 px sering meleset. Perbesar zoom browser sebelum screenshot bila perlu.
          </p>
        </Panel>
      </div>

      <div className="flex gap-1.5 rounded-xl border border-white/[0.08] bg-ink-900/70 p-1">
        {(
          [
            ['tempel', '⌘ Tempel tabel', 'utama'],
            ['manual', '✎ Form manual', ''],
            ['reward', '₨ Reward harian', ''],
            ['katalog', '▦ Katalog OCR', 'baru'],
          ] as const
        ).map(([v, l, tag]) => (
          <button
            key={v}
            onClick={() => {
              setTab(v)
              if (v === 'katalog' && !riwayatOcr.length) void muatRiwayat()
            }}
            className={`flex flex-1 items-center justify-center gap-1.5 rounded-lg px-3 py-2 text-[11.5px] font-semibold transition ${
              tab === v ? 'bg-ink-700 text-slate-100' : 'text-mute hover:text-slate-200'
            }`}
          >
            {l}
            {tag && <span className="rounded bg-brand/15 px-1.5 text-[9px] font-bold text-brand">{tag}</span>}
          </button>
        ))}
      </div>

      {tab === 'tempel' && (
        <div className="grid gap-4 xl:grid-cols-2">
          <Panel
            title="Tempel dari clipboard"
            sub="Ctrl+A → Ctrl+C di tabel TikTok Affiliate → tempel di bawah"
            right={
              <button className="btn !px-2 !py-1 !text-[10.5px]" onClick={() => { setTeks(contoh); jalankan(contoh) }}>
                Isi contoh
              </button>
            }
          >
            <textarea
              value={teks}
              onChange={(e) => setTeks(e.target.value)}
              placeholder={`Xiaomi TV A Pro 55 2026 | Layar 4K ...\tRp 5,2jt\t1\nCOOCAA 32 inch HD ...\tRp 1,7jt\t1`}
              className="input min-h-[168px] resize-y font-mono !text-[11px] leading-relaxed"
              spellCheck={false}
            />
            <div className="mt-2.5 flex gap-2">
              <button className="btn btn-primary flex-1 !text-[11.5px]" onClick={() => jalankan(teks)} disabled={!teks.trim()}>
                ⌘ Urai tabel
              </button>
              <button className="btn !text-[11.5px]" onClick={() => { setTeks(''); setHasil([]) }}>
                Bersihkan
              </button>
            </div>
            <p className="mt-2.5 rounded-lg border border-brand/15 bg-brand/[0.05] px-2.5 py-2 text-[10.5px] leading-relaxed text-brand/90">
              Aman: tidak login otomatis, tidak perlu ekstensi, tidak melanggar ketentuan platform.
            </p>
          </Panel>

          <Panel
            title="Hasil urai — verifikasi"
            sub="Nama dicocokkan ke SKU · Anda yang memutuskan"
            right={hasil.length > 0 ? <Badge tone={hasil.every((h) => h.yakin) ? 'ok' : 'warn'}>{hasil.filter((h) => h.yakin).length}/{hasil.length} cocok</Badge> : undefined}
            pad={false}
          >
            {hasil.length === 0 ? (
              <div className="px-4 py-12 text-center text-[12px] text-mute">
                Tempel tabel lalu klik <span className="font-semibold text-slate-200">Urai tabel</span>.
                <br />
                <span className="text-mute2">Parser membaca format: nama · GMV · unit</span>
              </div>
            ) : (
              <>
                <div className="scroll-x">
                  <table className="w-full min-w-[440px]">
                    <thead>
                      <tr>
                        <Th>Produk</Th>
                        <Th right>GMV</Th>
                        <Th right>Unit</Th>
                        <Th>SKU</Th>
                      </tr>
                    </thead>
                    <tbody>
                      {hasil.map((h, i) => (
                        <tr key={i} className="hover:bg-white/[0.02]">
                          <Td>
                            <div className="max-w-[190px] truncate text-[12px]">{h.nama}</div>
                          </Td>
                          <Td right className={h.gmv ? '!text-brand' : '!text-rose'}>
                            {h.gmv ? rp(h.gmv) : '—'}
                          </Td>
                          <Td right>{h.unit ?? '—'}</Td>
                          <Td>
                            {h.sku ? (
                              <Badge tone="ok">{h.sku}</Badge>
                            ) : (
                              <Badge tone="warn">baru</Badge>
                            )}
                          </Td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <div className="flex gap-2 border-t border-white/[0.06] px-4 py-3">
                  <button
                    className="btn btn-primary flex-1 !text-[11.5px]"
                    onClick={() => void simpan()}
                    disabled={!bolehTulis || !dbAktif()}
                    title={!dbAktif() ? 'Hubungkan database dulu' : !bolehTulis ? 'Buka kunci untuk menyimpan' : undefined}
                  >
                    {bolehTulis ? `Simpan ${hasil.filter((h) => h.gmv).length} baris` : 'Buka kunci untuk menyimpan'}
                  </button>
                  <button className="btn !text-[11.5px]">+ SKU baru</button>
                </div>
              </>
            )}
          </Panel>
        </div>
      )}

      {tab === 'katalog' && (
        <div className="space-y-4">
          <Panel
            title="Koreksi hasil OCR"
            sub="Angka Rp wajib Anda periksa · kolom Produk menentukan penautan"
            right={
              ocrHasil.length > 0
                ? <Badge tone={ocrHasil.filter((h) => h.produkId).length === ocrHasil.length ? 'ok' : 'warn'}>
                    {ocrHasil.filter((h) => h.produkId).length}/{ocrHasil.length} tertaut
                  </Badge>
                : undefined
            }
            pad={false}
          >
            {ocrHasil.length === 0 ? (
              <div className="px-4 py-10 text-center text-[12px] text-mute">
                Belum ada hasil. Letakkan screenshot tabel “Produk show” pada panel{' '}
                <span className="font-semibold text-slate-200">OCR screenshot</span> di atas.
                <div className="mt-1 text-[11px] text-mute2">
                  Setelah terbaca, hasilnya muncul di sini untuk dikoreksi sebelum disimpan.
                </div>
              </div>
            ) : (
              <>
                <div className="scroll-x">
                  <table className="w-full min-w-[680px]">
                    <thead>
                      <tr>
                        <Th>Nama terbaca</Th>
                        <Th right>Harga</Th>
                        <Th right>Komisi</Th>
                        <Th right>Tarif</Th>
                        <Th>Produk di database</Th>
                      </tr>
                    </thead>
                    <tbody>
                      {ocrHasil.map((h, i) => {
                        const pct = h.harga && h.komisi ? (h.komisi / h.harga) * 100 : null
                        return (
                          <tr key={i} className="hover:bg-white/[0.02]">
                            <Td>
                              <input
                                className="input !px-2 !py-1 !text-[11px]"
                                value={h.nama}
                                onChange={(e) => ubahBaris(i, { nama: e.target.value })}
                              />
                            </Td>
                            <Td right>
                              <input
                                className="input num !w-[96px] !px-2 !py-1 !text-right !text-[11px]"
                                inputMode="numeric"
                                value={h.harga ?? ''}
                                onChange={(e) => ubahBaris(i, { harga: parseRupiah(e.target.value) })}
                              />
                            </Td>
                            <Td right>
                              <input
                                className="input num !w-[86px] !px-2 !py-1 !text-right !text-[11px]"
                                inputMode="numeric"
                                value={h.komisi ?? ''}
                                onChange={(e) => ubahBaris(i, { komisi: parseRupiah(e.target.value) })}
                              />
                            </Td>
                            <Td right>
                              <span className={`num text-[11px] font-semibold ${!pct ? 'text-mute2' : pct >= 10 ? 'text-brand' : pct >= 5 ? 'text-amber' : 'text-rose'}`}>
                                {pct ? `${pct.toFixed(2)}%` : '—'}
                              </span>
                            </Td>
                            <Td>
                              <select
                                className="input !w-[170px] !px-2 !py-1 !text-[10.5px]"
                                value={h.produkId ?? ''}
                                onChange={(e) => pilihProduk(i, e.target.value)}
                              >
                                <option value="">— tidak ditautkan —</option>
                                {produkAcuan.map((p) => (
                                  <option key={p.id} value={p.id}>
                                    {p.sku} · {p.nama.slice(0, 28)}
                                  </option>
                                ))}
                              </select>
                            </Td>
                          </tr>
                        )
                      })}
                    </tbody>
                  </table>
                </div>
                <div className="flex flex-wrap items-center gap-2 border-t border-white/[0.06] px-4 py-3">
                  <span className="text-[10.5px] text-mute2">
                    {ocrHasil.filter((h) => h.harga).length} baris berharga · keyakinan OCR {ocrYakin}%
                  </span>
                  <button
                    className="btn btn-primary ml-auto !text-[11.5px]"
                    onClick={() => void simpanOcr()}
                    disabled={!bolehTulis || !dbAktif()}
                    title={!dbAktif() ? 'Hubungkan database dulu' : !bolehTulis ? 'Buka kunci untuk menyimpan' : undefined}
                  >
                    {bolehTulis ? `Simpan ${ocrHasil.filter((h) => h.harga).length} baris ke riset` : 'Buka kunci untuk menyimpan'}
                  </button>
                  <button className="btn !text-[11.5px]" onClick={() => { setOcrHasil([]); setOcrInfo(null) }}>
                    Kosongkan
                  </button>
                </div>
              </>
            )}
          </Panel>

          <Panel
            title="Riwayat tarif terbaca"
            sub="Tersimpan di tabel katalog_ocr · bisa dibandingkan antar screenshot"
            right={
              <button className="btn !px-2 !py-1 !text-[10.5px]" onClick={() => void muatRiwayat()}>
                Muat ulang
              </button>
            }
            pad={false}
          >
            {riwayatOcr.length === 0 ? (
              <div className="px-4 py-8 text-center text-[11.5px] text-mute2">
                Belum ada riwayat. Simpan hasil OCR pertama untuk mulai mencatat tarif.
              </div>
            ) : (
              <div className="scroll-x">
                <table className="w-full min-w-[560px]">
                  <thead>
                    <tr>
                      <Th>Nama</Th>
                      <Th right>Harga</Th>
                      <Th right>Komisi</Th>
                      <Th right>Tarif</Th>
                      <Th>Produk</Th>
                      <Th right>Dicek</Th>
                    </tr>
                  </thead>
                  <tbody>
                    {riwayatOcr.map((r) => (
                      <tr key={r.id} className="hover:bg-white/[0.02]">
                        <Td><div className="max-w-[220px] truncate text-[11.5px]">{r.nama}</div></Td>
                        <Td right>{r.harga ? rp(r.harga) : '—'}</Td>
                        <Td right>{r.komisi ? rp(r.komisi) : '—'}</Td>
                        <Td right className="!text-brand">{r.tarifPct ? `${r.tarifPct}%` : '—'}</Td>
                        <Td>{r.sku ? <Badge tone="ok">{r.sku}</Badge> : <Badge tone="warn">lepas</Badge>}</Td>
                        <Td right className="!text-[10px] !text-mute2">
                          {new Date(r.dicekPada).toLocaleDateString('id-ID', { day: 'numeric', month: 'short' })}
                        </Td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </Panel>
        </div>
      )}

      {tab === 'manual' && (
        <div className="grid gap-4 xl:grid-cols-[1fr_1.2fr]">
          <Panel title="Form manual" sub="Untuk 2–3 baris, lebih cepat dari menyalin">
            <div className="space-y-3">
              <label className="block">
                <div className="label mb-1.5">Produk</div>
                <select className="input" value={manual.produk} onChange={(e) => setManual({ ...manual, produk: e.target.value })}>
                  {gmvProduk.map((p) => (
                    <option key={p.sku} value={p.sku}>
                      {p.nama}
                    </option>
                  ))}
                </select>
              </label>
              <div className="grid grid-cols-2 gap-3">
                <label className="block">
                  <div className="label mb-1.5">GMV</div>
                  <input
                    className="input"
                    inputMode="numeric"
                    placeholder="5200000"
                    value={manual.gmv}
                    onChange={(e) => setManual({ ...manual, gmv: e.target.value })}
                  />
                </label>
                <label className="block">
                  <div className="label mb-1.5">Unit</div>
                  <input
                    className="input"
                    inputMode="numeric"
                    value={manual.unit}
                    onChange={(e) => setManual({ ...manual, unit: e.target.value })}
                  />
                </label>
              </div>
              <button
                className="btn btn-primary w-full !text-[11.5px]"
                disabled={!bolehTulis || !dbAktif()}
                onClick={async () => {
                  if (!manual.gmv) return
                  const p = gmvProduk.find((x) => x.sku === manual.produk)
                  if (!p) return
                  const nilai = parseRupiah(manual.gmv)
                  if (!nilai) {
                    setSimpanStatus({ t: 'err', m: 'GMV tidak terbaca. Tulis 5200000 atau 5,2jt.' })
                    return
                  }
                  setSimpanStatus({ t: 'proses', m: 'Menyimpan…' })
                  try {
                    if (dbAktif()) {
                      await simpanGmv([
                        {
                          tanggal: hariIni,
                          produkId: p.id ?? p.sku,
                          nama: p.nama,
                          gmv: nilai,
                          unit: Number(manual.unit) || 1,
                        },
                      ])
                      await muatUlang()
                      setSimpanStatus({ t: 'ok', m: `${p.nama} tersimpan (${rp(nilai)}).` })
                    } else {
                      setSimpanStatus({ t: 'err', m: 'Database belum terhubung — nilai tidak tersimpan permanen.' })
                    }
                    setTersimpan((s) => [...new Set([...s, p.sku])])
                    setManual({ ...manual, gmv: '' })
                  } catch (e) {
                    setSimpanStatus({ t: 'err', m: pesanError(e) })
                  }
                }}
              >
                Simpan &amp; lanjut (Enter)
              </button>
              <p className="text-[10.5px] leading-relaxed text-mute2">
                Setiap baris menyimpan <span className="font-mono text-mute">input_mode = manual</span> agar asalnya bisa
                ditelusuri nanti.
              </p>
            </div>
          </Panel>

          <Panel title="Snapshot terakhir" sub="Daftar produk · 12 Des 2026" pad={false}>
            <div className="scroll-x">
              <table className="w-full min-w-[420px]">
                <thead>
                  <tr>
                    <Th>Produk</Th>
                    <Th right>GMV</Th>
                    <Th right>Unit</Th>
                    <Th>Status</Th>
                  </tr>
                </thead>
                <tbody>
                  {gmvProduk.map((p) => (
                    <tr key={p.sku} className="hover:bg-white/[0.02]">
                      <Td>
                        <div className="text-[12px]">{p.nama}</div>
                        <div className="text-[10px] text-mute2">{p.sku}</div>
                      </Td>
                      <Td right className="!text-brand">{rp(p.gmv)}</Td>
                      <Td right>{p.unit}</Td>
                      <Td>
                        {tersimpan.includes(p.sku) ? <Badge tone="ok">diperbarui</Badge> : <Badge tone="mute">tersimpan</Badge>}
                      </Td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Panel>
        </div>
      )}

      {tab === 'reward' && (
        <div className="grid gap-4 xl:grid-cols-[1fr_1.3fr]">
          <Panel title="Reward harian" sub="Dari Analitik Reward — total satu hari">
            <div className="space-y-3">
              <label className="block">
                <div className="label mb-1.5">Tanggal</div>
                <input
                  type="date"
                  className="input"
                  value={reward.tanggal}
                  onChange={(e) => setReward({ ...reward, tanggal: e.target.value })}
                />
              </label>
              <label className="block">
                <div className="label mb-1.5">Total reward (Rp)</div>
                <input
                  className="input"
                  inputMode="numeric"
                  placeholder="31080"
                  value={reward.jumlah}
                  onChange={(e) => setReward({ ...reward, jumlah: e.target.value })}
                />
              </label>
              <label className="block">
                <div className="label mb-1.5">Jenis hari</div>
                <div className="flex gap-2">
                  {[
                    ['biasa', 'Hari biasa'],
                    ['event', 'Hari event'],
                  ].map(([v, l]) => (
                    <button
                      key={v}
                      onClick={() => setReward({ ...reward, jenis: v })}
                      className={`flex-1 rounded-xl border px-3 py-2 text-[11.5px] font-semibold transition ${
                        reward.jenis === v
                          ? 'border-brand/40 bg-brand/[0.09] text-brand'
                          : 'border-white/10 text-mute hover:border-white/20'
                      }`}
                    >
                      {l}
                    </button>
                  ))}
                </div>
              </label>
              <button
                className="btn btn-primary w-full !text-[11.5px]"
                disabled={!bolehTulis || !dbAktif()}
                onClick={async () => {
                  if (!reward.jumlah) return
                  const nilai = parseRupiah(reward.jumlah)
                  if (!nilai) {
                    setSimpanStatus({ t: 'err', m: 'Reward tidak terbaca. Tulis 31080 atau 31,1rb.' })
                    return
                  }
                  setSimpanStatus({ t: 'proses', m: 'Menyimpan reward…' })
                  try {
                    if (dbAktif()) {
                      await simpanReward([
                        { tanggal: reward.tanggal, reward: nilai, jenis: reward.jenis as 'biasa' | 'event' },
                      ])
                      await muatUlang()
                      setSimpanStatus({ t: 'ok', m: `Reward ${rp(nilai)} tersimpan untuk ${reward.tanggal}.` })
                    } else {
                      setSimpanStatus({ t: 'err', m: 'Database belum terhubung — reward tidak tersimpan permanen.' })
                    }
                    setTersimpan((s) => [...new Set([...s, 'hari-' + reward.tanggal])])
                    setReward({ ...reward, jumlah: '' })
                  } catch (e) {
                    setSimpanStatus({ t: 'err', m: pesanError(e) })
                  }
                }}
              >
                Simpan reward
              </button>
              <p className="rounded-lg border border-amber/15 bg-amber/[0.05] px-2.5 py-2 text-[10.5px] leading-relaxed text-amber/90">
                Wajib isi jenis hari. Tanpa itu, lonjakan 8 Des akan terbaca sebagai pertumbuhan padahal efek kampanye.
              </p>
            </div>
          </Panel>

          <Panel title="Reward 30 hari terakhir" sub="Sumber: Analitik Reward · sudah diverifikasi" pad={false}>
            <div className="scroll-x">
              <table className="w-full min-w-[420px]">
                <thead>
                  <tr>
                    <Th>Tanggal</Th>
                    <Th right>Reward</Th>
                    <Th>Jenis</Th>
                    <Th>Mode</Th>
                  </tr>
                </thead>
                <tbody>
                  {[...reward30].reverse().map((d) => (
                    <tr key={d.d} className="hover:bg-white/[0.02]">
                      <Td className="!text-[11.5px] text-mute">
                        {new Date(d.d + 'T00:00:00').toLocaleDateString('id-ID', {
                          day: '2-digit',
                          month: 'short',
                        })}
                      </Td>
                      <Td right className={d.jenis === 'event' ? '!text-amber' : ''}>
                        {rp(d.r)}
                      </Td>
                      <Td>{d.jenis === 'event' ? <Badge tone="warn">event</Badge> : <Badge tone="mute">biasa</Badge>}</Td>
                      <Td className="!text-[10.5px] text-mute2">manual</Td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Panel>
        </div>
      )}

      <div className="grid gap-4 md:grid-cols-3">
        <Panel title="Ritual harian" sub="2,5 menit dari PC">
          <ol className="space-y-1.5 text-[11.3px] leading-relaxed text-mute">
            {[
              'Analitik Reward → salin total hari ini (~40 dtk)',
              'Daftar produk → salin tabel GMV (~40 dtk)',
              'Postingan → salin 10 konten teratas (~40 dtk)',
              'Planner → ubah status konten tayang (~30 dtk)',
            ].map((t, i) => (
              <li key={t} className="flex gap-2">
                <span className="num grid h-4 w-4 shrink-0 place-items-center rounded bg-brand/12 text-[9.5px] font-bold text-brand">
                  {i + 1}
                </span>
                <span>{t}</span>
              </li>
            ))}
          </ol>
        </Panel>
        <Panel title="Mingguan & bulanan" sub="Platform hanya memberi agregat jendela">
          <ul className="space-y-1.5 text-[11.3px] leading-relaxed text-mute">
            <li>· <span className="font-semibold text-slate-200">Senin, 10 mnt:</span> tempel jendela 7/30/60 hari, bandingkan.</li>
            <li>· <span className="font-semibold text-slate-200">Bulanan:</span> unduh PDF laporan untuk arsip.</li>
            <li>· <span className="font-semibold text-slate-200">Hasil 3 bulan:</span> deret waktu milik Anda sendiri.</li>
          </ul>
        </Panel>
      </div>

      <p className="text-[10.5px] leading-relaxed text-mute2">
        Parser bekerja pada teks yang Anda tempel — tidak ada koneksi ke akun TikTok Anda. Data contoh memakai angka nyata
        dari lampiran agar Anda bisa langsung mencoba formatnya.
      </p>
    </div>
  )
}
