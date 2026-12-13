import { useEffect, useMemo, useState } from 'react'
import { kandidatBerskor } from '../data/kandidat'
import { promptVideo, promptUntuk, skuKeId, type PromptVideo } from '../data/prompts'
import { rp, rpShort } from '../lib/format'
import { Badge, Panel } from '../components/ui'
import { UnggahReferensi } from '../components/UnggahReferensi'
import { PembuatPrompt } from '../components/PembuatPrompt'
import { produkRiil } from '../data/tiktokRiil'

export default function StudioVideo({ focusSku }: { focusSku: string }) {
  const [sku, setSku] = useState(focusSku)
  const [mode, setMode] = useState<'struktur' | 'ai' | 'naskah' | 'buat'>('struktur')
  const [copied, setCopied] = useState<string | null>(null)

  useEffect(() => setSku(focusSku), [focusSku])

  const daftarProduk = useMemo(() => {
    const map = new Map<string, { id: string; nama: string; jumlah: number }>()
    promptVideo.forEach((p) => {
      const id = skuKeId[p.sku] ?? p.sku
      const cur = map.get(id)
      map.set(id, { id, nama: p.produk, jumlah: (cur?.jumlah ?? 0) + 1 })
    })
    return [...map.values()]
  }, [])

  const prompts = promptUntuk(sku)
  // produk riil yang cocok, dipakai sebagai kunci penyimpanan gambar referensi
  const produkCocok = useMemo(() => {
    const nama = (prompts[0]?.produk ?? '').toLowerCase()
    const kunci = ['kasur', 'sofa', 'tv', 'mesin cuci', 'blender', 'humidifier', 'vacuum', 'kompor', 'rice cooker']
    const ketemu = kunci.find((k) => nama.includes(k))
    if (!ketemu) return produkRiil[0]
    return (
      produkRiil.find((p) => p.nama.toLowerCase().includes(ketemu.split(' ')[0])) ??
      produkRiil.find((p) => p.kategori.includes(ketemu.split(' ')[0])) ??
      produkRiil[0]
    )
  }, [prompts])
  const kandidat = kandidatBerskor.find((k) => k.id === sku)
  const produkAktif = prompts[0]?.produk ?? daftarProduk[0]?.nama ?? ''

  const copy = async (text: string, key: string) => {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(key)
      setTimeout(() => setCopied(null), 1800)
    } catch {
      setCopied('err')
    }
  }

  const promptTeks = (p: PromptVideo) =>
    [
      p.promptAI,
      '',
      `RESOLUTION: 1080x1920 (9:16), 30fps`,
      `DURATION: ${p.durasi} detik`,
      `AUDIO: tidak perlu — VO ditambahkan di editing`,
      `ON-SCREEN TEXT (untuk editor): ${p.segmen.map((s) => s.display).join(' → ')}`,
      `VO SCRIPT: ${p.segmen.map((s) => s.vo).join(' ')}`,
    ].join('\n')

  const naskahTeks = (p: PromptVideo) =>
    [
      `PRODUK: ${p.produk}`,
      `DURASI: ${p.durasi} detik · PILAR: ${p.pilar}`,
      `HOOK (3 detik): ${p.hook}`,
      '',
      ...p.segmen.map(
        (s) =>
          `[${s.waktu}]\nVISUAL : ${s.visual}\nTEKS   : ${s.display}\nVO     : ${s.vo}\n`,
      ),
      `CTA: ${p.cta}`,
    ].join('\n')

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-end gap-3">
        <div>
          <h1 className="text-[22px] font-semibold tracking-tight">Studio Video</h1>
          <p className="mt-0.5 text-[12.5px] text-mute">
            Prompt siap pakai untuk generator video AI · durasi 10 &amp; 15 detik
          </p>
        </div>
        <div className="ml-auto">
          <Badge tone="violet">{promptVideo.length} naskah · {daftarProduk.length} produk</Badge>
        </div>
      </div>

      {/* pemilih produk */}
      <div className="flex gap-2 overflow-x-auto pb-1">
        {daftarProduk.map((d) => {
          const aktif = d.id === sku
          const k = kandidatBerskor.find((x) => x.id === d.id)
          return (
            <button
              key={d.id}
              onClick={() => setSku(d.id)}
              className={`shrink-0 rounded-xl border px-3 py-2 text-left transition ${
                aktif
                  ? 'border-brand/40 bg-brand/[0.09]'
                  : 'border-white/[0.07] bg-ink-900/60 hover:border-white/[0.15]'
              }`}
            >
              <div className={`text-[11.5px] font-semibold ${aktif ? 'text-brand' : 'text-slate-200'}`}>
                {d.nama.length > 26 ? d.nama.slice(0, 26) + '…' : d.nama}
              </div>
              <div className="mt-0.5 flex items-center gap-1.5 text-[10px] text-mute2">
                <span>{d.jumlah} prompt</span>
                {k && <span>· komisi {k.komisiPct}%</span>}
              </div>
            </button>
          )
        })}
      </div>

      {kandidat && (
        <div className="panel flex flex-wrap items-center gap-x-5 gap-y-2 px-4 py-3">
          <div className="text-[12.5px] font-semibold">{produkAktif}</div>
          <div className="flex items-center gap-4 text-[11px] text-mute">
            <span>
              Harga <span className="num font-semibold text-slate-200">{rpShort(kandidat.harga)}</span>
            </span>
            <span>
              Komisi <span className="num font-semibold text-brand">{kandidat.komisiPct}%</span>
            </span>
            <span>
              Per order <span className="num font-semibold text-brand">{rp(kandidat.komisiRp)}</span>
            </span>
            <span className="hidden sm:inline">
              Pesaing <span className="font-semibold text-slate-200">{kandidat.pesaing}</span>
            </span>
          </div>
          <div className="ml-auto flex gap-1.5 rounded-lg border border-white/[0.08] p-0.5">
            {(
              [
                ['struktur', 'Tabel segmen'],
                ['ai', 'Prompt AI'],
                ['naskah', 'Naskah lengkap'],
                ['buat', 'Buat prompt baru'],
              ] as const
            ).map(([v, l]) => (
              <button
                key={v}
                onClick={() => setMode(v)}
                className={`rounded-md px-2.5 py-1 text-[11px] font-semibold transition ${
                  mode === v ? 'bg-ink-700 text-slate-100' : 'text-mute hover:text-slate-200'
                }`}
              >
                {l}
              </button>
            ))}
          </div>
        </div>
      )}

      {prompts.length === 0 && (
        <Panel>
          <div className="py-10 text-center text-[12.5px] text-mute">
            Belum ada prompt untuk produk ini. Pilih produk lain di atas, atau buat prompt baru di halaman Riset Produk.
          </div>
        </Panel>
      )}

      {/* referensi visual + pembuat prompt multi-generator */}
      <div className="grid gap-4 xl:grid-cols-2">
        <UnggahReferensi produkKunci={produkCocok.pid} />
        <PembuatPrompt produkAwal={produkCocok.pid} />
      </div>

      <div className="grid gap-4 xl:grid-cols-2">
        {prompts.map((p) => (
          <div key={p.id} className="panel animate-rise overflow-hidden">
            {/* header */}
            <div className="border-b border-white/[0.06] bg-ink-850/40 px-4 py-3">
              <div className="flex items-center gap-2">
                <Badge tone={p.durasi === 10 ? 'ok' : 'info'}>{p.durasi} detik</Badge>
                <Badge tone="violet">{p.pilar}</Badge>
                <div className="ml-auto flex gap-1">
                  <button
                    className="btn !px-2 !py-1 !text-[10.5px]"
                    onClick={() =>
                      copy(mode === 'ai' ? promptTeks(p) : mode === 'naskah' ? naskahTeks(p) : naskahTeks(p), p.id + mode)
                    }
                  >
                    {copied === p.id + mode ? '✓ Tersalin' : 'Salin'}
                  </button>
                </div>
              </div>
              <p className="mt-2 text-[12px] leading-snug">
                <span className="text-mute2">Hook: </span>
                <span className="font-semibold text-slate-100">“{p.hook}”</span>
              </p>
              <p className="mt-1 text-[10.5px] leading-relaxed text-mute2">
                Tujuan: {p.tujuan}
              </p>
            </div>

            {mode === 'struktur' && (
              <div className="divide-y divide-white/[0.05]">
                {p.segmen.map((s) => (
                  <div key={s.waktu} className="px-4 py-2.5">
                    <div className="flex items-center gap-2">
                      <span className="num rounded bg-ink-700 px-1.5 py-0.5 text-[10px] font-bold text-brand-2">
                        {s.waktu}s
                      </span>
                      <span className="truncate text-[10.8px] font-medium text-amber">“{s.display}”</span>
                    </div>
                    <div className="mt-1.5 grid gap-1 text-[11.3px] leading-relaxed">
                      <div>
                        <span className="mr-1 rounded bg-white/[0.06] px-1 py-0.5 text-[9.5px] font-bold text-mute">
                          VISUAL
                        </span>
                        <span className="text-slate-300">{s.visual}</span>
                      </div>
                      <div>
                        <span className="mr-1 rounded bg-white/[0.06] px-1 py-0.5 text-[9.5px] font-bold text-mute">VO</span>
                        <span className="text-mute">{s.vo}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {mode === 'ai' && (
              <div className="p-4">
                <div className="mb-2 flex items-center gap-2">
                  <span className="label">Prompt generator video</span>
                  <Badge tone="mute">Bahasa Inggris</Badge>
                  <span className="ml-auto text-[10px] text-mute2">Veo · Sora · Kling · Runway</span>
                </div>
                <pre className="max-h-[280px] overflow-auto whitespace-pre-wrap rounded-xl border border-white/[0.08] bg-ink-950/70 p-3 text-[10.8px] leading-relaxed text-slate-300">
                  {promptTeks(p)}
                </pre>
                <button
                  className="btn btn-primary mt-2.5 w-full !text-[11.5px]"
                  onClick={() => copy(promptTeks(p), p.id + 'ai' + 'full')}
                >
                  {copied === p.id + 'ai' + 'full' ? '✓ Prompt tersalin' : '⧉ Salin prompt'}
                </button>
              </div>
            )}

            {mode === 'naskah' && (
              <div className="p-4">
                <pre className="max-h-[300px] overflow-auto whitespace-pre-wrap rounded-xl border border-white/[0.08] bg-ink-950/70 p-3 text-[11px] leading-relaxed text-slate-300">
                  {naskahTeks(p)}
                </pre>
                <div className="mt-2.5 rounded-lg border border-brand/15 bg-brand/[0.05] px-2.5 py-2 text-[10.8px] leading-relaxed text-brand/90">
                  CTA: {p.cta} · sebut harga di 3 detik pertama, arahkan ke keranjang di 2 detik terakhir.
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* panduan */}
      <div className="grid gap-4 md:grid-cols-3">
        <Panel title="Kenapa 10 detik" sub="Untuk volume & pengujian hook">
          <ul className="space-y-1.5 text-[11.3px] leading-relaxed text-mute">
            <li>· Satu ide, satu hook, satu CTA.</li>
            <li>· Cukup untuk uji angle tanpa biaya besar.</li>
            <li>· Cocok untuk produk &lt; Rp 1,5 jt dan impulse buy.</li>
            <li>· 92% tayangan terjadi di 5 jam pertama → 10 detik memaksimalkan retensi awal.</li>
          </ul>
        </Panel>
        <Panel title="Kenapa 15 detik" sub="Untuk tiket besar">
          <ul className="space-y-1.5 text-[11.3px] leading-relaxed text-mute">
            <li>· Ada ruang untuk membangun bukti &amp; membandingkan.</li>
            <li>· Untuk produk &gt; Rp 2 jt, orang butuh alasan sebelum klik.</li>
            <li>· Demo fungsi &amp; perbandingan butuh 3–4 scene.</li>
            <li>· Gunakan hanya setelah hook 10 detik terbukti bekerja.</li>
          </ul>
        </Panel>
        <Panel title="Aturan produksi" sub="Agar konten tidak jadi biaya">
          <ul className="space-y-1.5 text-[11.3px] leading-relaxed text-mute">
            <li>· <span className="text-rose">Jangan</span> buat 3 konten untuk produk yang sama dengan hook identik.</li>
            <li>· 1 hook = 1 akun = 1 angle (hindari duplikat).</li>
            <li>· Setiap prompt sudah memuat VO + display text — tinggal rekam.</li>
            <li>· Ukur hasilnya dengan komisi, bukan tayangan.</li>
          </ul>
        </Panel>
      </div>

      <p className="text-[10.5px] leading-relaxed text-mute2">
        Catatan: prompt AI dirancang untuk generator video tanpa teks bawaan. Display text &amp; VO ditambahkan
        di tahap editing supaya Anda bisa menguji beberapa versi teks pada visual yang sama — cara termurah menemukan
        hook yang bekerja.
      </p>
    </div>
  )
}
