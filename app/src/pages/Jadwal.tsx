import { useEffect, useMemo, useState } from 'react'
import { useData } from '../lib/data'
import { dbAktif, pesanError } from '../lib/db'
import { sesiTulis } from '../lib/tulis'
import { tandaiTayang } from '../lib/repo'
import {
  TARGET_HARIAN,
  buatJadwal,
  geserTanggal,
  ringkasJadwal,
  slotBerikutnya,
  tanggalLokal,
  type SlotJadwal,
  type StatusSlot,
} from '../lib/jadwal'
import { kandidatBerskor } from '../data/kandidat'
import { promptUntuk } from '../data/prompts'
import { Badge, Panel } from '../components/ui'

const GAYA: Record<StatusSlot, { titik: string, chip: string, label: string }> = {
  terpenuhi: { titik: 'bg-brand', chip: 'border-brand/30 bg-brand/[0.09] text-brand', label: 'terpenuhi' },
  terlambat: { titik: 'bg-rose', chip: 'border-rose/30 bg-rose/[0.09] text-rose', label: 'terlambat' },
  sekarang: { titik: 'bg-amber', chip: 'border-amber/40 bg-amber/[0.12] text-amber', label: 'sekarang' },
  menunggu: { titik: 'bg-ink-600', chip: 'border-white/10 bg-white/[0.03] text-mute', label: 'menunggu' },
}

const namaHari = (tgl: string) =>
  new Date(tgl + 'T00:00:00').toLocaleDateString('id-ID', { weekday: 'short', day: 'numeric', month: 'short' })

export default function Jadwal() {
  const { konten, status, muatUlang } = useData()
  const [pilihan, setPilihan] = useState(() => tanggalLokal(new Date()))
  const [aksi, setAksi] = useState<{ t: 'ok' | 'err' | 'proses'; m: string } | null>(null)
  const [panelSekarang, setPanelSekarang] = useState<string | null>(null)

  // konten tayang dari database (arsip = bukti upload)
  const tayang = useMemo(
    () =>
      konten
        .filter((k) => k.tayangPada)
        .map((k) => ({
          judul: k.judul,
          akun: k.akun,
          tayangPada: `${k.tayangPada}T${String(Math.floor((k.menitTayang ?? 0) / 60)).padStart(2, '0')}:${String((k.menitTayang ?? 0) % 60).padStart(2, '0')}`,
        })),
    [konten],
  )

  const [detak, setDetak] = useState(0)
  useEffect(() => {
    const t = setInterval(() => setDetak((d) => d + 1), 60_000)
    return () => clearInterval(t)
  }, [])

  const semua = useMemo(
    () =>
      buatJadwal(tayang, {
        dari: geserTanggal(pilihan, -5),
        sampai: geserTanggal(pilihan, 2),
        sekarang: new Date(),
      }),
    // detak dipakai agar status "sekarang" ikut berubah tiap menit
    [tayang, pilihan, detak],
  )

  const hariIni = semua.filter((s) => s.tanggal === pilihan)
  const ringkas = ringkasJadwal(hariIni)
  const berikut = slotBerikutnya(semua)
  const bolehTulis = sesiTulis()

  const strip = Array.from({ length: 8 }, (_, i) => geserTanggal(pilihan, i - 5))

  const simpanTayang = async (slot: SlotJadwal, produk: string) => {
    if (!dbAktif() || !bolehTulis) {
      setAksi({ t: 'err', m: 'Butuh koneksi database + PIN untuk mencatat tayangan.' })
      return
    }
    setAksi({ t: 'proses', m: 'Mencatat tayangan…' })
    try {
      await tandaiTayang({
        judul: produk,
        akun: 'manual',
        tanggal: slot.tanggal,
        menit: slot.menit,
      })
      await muatUlang()
      setPanelSekarang(null)
      setAksi({ t: 'ok', m: `Tercatat tayang ${slot.jam} · slot otomatis terpenuhi.` })
    } catch (e) {
      setAksi({ t: 'err', m: pesanError(e) })
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-end gap-3">
        <div>
          <h1 className="text-[22px] font-semibold tracking-tight">Jadwal Upload</h1>
          <p className="mt-0.5 text-[12.5px] text-mute">
            {TARGET_HARIAN} slot/hari · terisi otomatis begitu konten masuk arsip
          </p>
        </div>
        <div className="ml-auto flex flex-wrap items-center gap-2">
          <Badge tone={ringkas.pct >= 80 ? 'ok' : ringkas.terlambat > 0 ? 'bad' : 'warn'}>
            {ringkas.terpenuhi}/{ringkas.total} slot hari ini
          </Badge>
          <Badge tone={status === 'siap' ? 'info' : 'mute'}>
            {status === 'siap' ? 'aturan dari database' : 'data lampiran'}
          </Badge>
        </div>
      </div>

      {aksi && (
        <div
          className={`flex items-center gap-2 rounded-xl border px-3 py-2 text-[11.5px] ${
            aksi.t === 'ok'
              ? 'border-brand/25 bg-brand/[0.07] text-brand'
              : aksi.t === 'err'
                ? 'border-amber/30 bg-amber/[0.07] text-amber'
                : 'border-white/10 bg-white/[0.03] text-mute'
          }`}
        >
          <span>{aksi.t === 'ok' ? '✓' : aksi.t === 'err' ? '!' : '⋯'}</span>
          <span className="flex-1">{aksi.m}</span>
          <button className="text-mute2 hover:text-slate-200" onClick={() => setAksi(null)}>
            ✕
          </button>
        </div>
      )}

      {/* strip tanggal */}
      <div className="flex gap-1.5 overflow-x-auto pb-1">
        {strip.map((tgl) => {
          const s = ringkasJadwal(semua.filter((x) => x.tanggal === tgl))
          const aktif = tgl === pilihan
          const lewat = tgl < tanggalLokal(new Date())
          return (
            <button
              key={tgl}
              onClick={() => setPilihan(tgl)}
              className={`min-w-[92px] flex-1 rounded-xl border px-2 py-2 text-left transition ${
                aktif ? 'border-brand/40 bg-brand/[0.08]' : 'border-white/[0.07] bg-white/[0.02] hover:border-white/15'
              }`}
            >
              <div className={`text-[10px] font-semibold uppercase tracking-wide ${aktif ? 'text-brand' : 'text-mute2'}`}>
                {tgl === tanggalLokal(new Date()) ? 'Hari ini' : namaHari(tgl)}
              </div>
              <div className="mt-1 flex items-end gap-1">
                <span className="num text-[15px] font-bold">{s.terpenuhi}</span>
                <span className="mb-0.5 text-[10px] text-mute2">/{s.total}</span>
                {lewat && s.terpenuhi < s.total && (
                  <span className="mb-1 ml-auto h-1.5 w-1.5 rounded-full bg-rose" title="ada slot terlewat" />
                )}
              </div>
              <div className="mt-1 h-[3px] overflow-hidden rounded-full bg-ink-700">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-brand-2 to-brand"
                  style={{ width: `${s.pct}%` }}
                />
              </div>
            </button>
          )
        })}
      </div>

      <div className="grid gap-4 xl:grid-cols-[1.45fr_1fr]">
        {/* ---------------- kolom kiri: slot ---------------- */}
        <div className="space-y-4">
          <Panel
            title={`Slot ${namaHari(pilihan)}`}
            sub="Tutup otomatis bila ada konten tayang dalam ±70 menit dari jam slot"
            right={<Badge tone={ringkas.pct === 100 ? 'ok' : 'warn'}>{ringkas.pct}%</Badge>}
            pad={false}
          >
            <div className="divide-y divide-white/[0.05]">
              {hariIni.map((s) => {
                const g = GAYA[s.status]
                return (
                  <div key={s.id} className="flex items-center gap-3 px-4 py-3">
                    <span className={`h-2 w-2 shrink-0 rounded-full ${g.titik}`} />
                    <div className="w-[52px] shrink-0">
                      <div className="num text-[13px] font-bold">{s.jam}</div>
                      <div className="text-[9.5px] uppercase text-mute2">{s.jenis}</div>
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="truncate text-[11.5px] text-mute">{s.label}</div>
                      {s.konten ? (
                        <div className="mt-0.5 truncate text-[11px] text-slate-200">
                          {s.konten.judul}
                          <span className="text-mute2"> · {s.konten.akun}</span>
                        </div>
                      ) : (
                        <div className="mt-0.5 text-[11px] text-mute2">
                          {s.status === 'sekarang'
                            ? `Waktunya sekarang · sisa ${s.sisaMenit} menit`
                            : s.status === 'menunggu'
                              ? `Belum ada konten · ${s.sisaMenit ?? 0} menit lagi`
                              : 'Tidak ada konten tayang di jam ini'}
                        </div>
                      )}
                    </div>
                    {s.status === 'terpenuhi' ? (
                      <span className={`rounded-md border px-2 py-1 text-[10px] font-semibold ${g.chip}`}>terpenuhi</span>
                    ) : (
                      <button
                        className="btn !px-2 !py-1 !text-[10.5px]"
                        onClick={() => setPanelSekarang(s.id)}
                        disabled={s.status === 'menunggu' && s.tanggal > tanggalLokal(new Date())}
                      >
                        Tandai tayang
                      </button>
                    )}
                  </div>
                )
              })}
            </div>
            <div className="border-t border-white/[0.06] px-4 py-2.5 text-[10.5px] leading-relaxed text-mute2">
              Slot ditutup oleh bukti, bukan centang. Begitu konten masuk arsip dengan jam tayang, slotnya
              berubah jadi <span className="text-brand">terpenuhi</span> di sini.
            </div>
          </Panel>

          {panelSekarang && (
            <Panel title="Pilih konten yang baru tayang" sub="Ambil dari produk berprompt, atau tulis manual">
              <div className="space-y-2">
                <div className="grid gap-2 sm:grid-cols-2">
                  {kandidatBerskor.slice(0, 6).map((k) => (
                    <button
                      key={k.id}
                      onClick={() => {
                        const s = hariIni.find((x) => x.id === panelSekarang)
                        if (s) void simpanTayang(s, k.nama)
                      }}
                      className="rounded-xl border border-white/[0.08] bg-white/[0.02] px-2.5 py-2 text-left transition hover:border-brand/30 hover:bg-brand/[0.05]"
                    >
                      <div className="truncate text-[11.5px] font-medium">{k.nama}</div>
                      <div className="mt-0.5 text-[10px] text-mute2">
                        {k.kategori} · {promptUntuk(k.id).length} prompt
                      </div>
                    </button>
                  ))}
                </div>
                <button className="btn w-full !text-[11px]" onClick={() => setPanelSekarang(null)}>
                  Batal
                </button>
              </div>
            </Panel>
          )}
        </div>

        {/* ---------------- kolom kanan ---------------- */}
        <div className="space-y-4">
          <Panel title="Kerjakan sekarang" sub="Satu slot, satu aksi">
            {berikut ? (
              <div>
                <div className="flex items-baseline gap-2">
                  <span className="num text-[26px] font-bold tracking-tight">{berikut.jam}</span>
                  <span className="text-[11.5px] text-mute">{namaHari(berikut.tanggal)}</span>
                  <span className={`ml-auto rounded-md border px-2 py-0.5 text-[10px] font-semibold ${GAYA[berikut.status].chip}`}>
                    {GAYA[berikut.status].label}
                  </span>
                </div>
                <p className="mt-1 text-[11.5px] leading-relaxed text-mute">
                  {berikut.status === 'sekarang'
                    ? `Jendela tayang masih ${berikut.sisaMenit} menit. Posting sekarang, lalu tandai.`
                    : berikut.status === 'terlambat'
                      ? 'Slot ini sudah lewat tanpa konten. Isi slot berikutnya atau tandai susulan.'
                      : `Slot dibuka ${berikut.sisaMenit} menit lagi. Siapkan bahan videonya.`}
                </p>
                <div className="mt-3 space-y-1.5">
                  {['Buka Studio Video, pilih produk berprompt', 'Rekam & edit sesuai naskah 10/15 detik', 'Upload, lalu klik Tandai tayang'].map(
                    (t, i) => (
                      <div key={t} className="flex items-start gap-2 text-[11px] text-mute">
                        <span className="num mt-[1px] grid h-4 w-4 shrink-0 place-items-center rounded bg-brand/12 text-[9px] font-bold text-brand">
                          {i + 1}
                        </span>
                        {t}
                      </div>
                    ),
                  )}
                </div>
              </div>
            ) : (
              <p className="text-[11.5px] text-mute">Semua slot pada rentang ini terpenuhi.</p>
            )}
          </Panel>

          <Panel title="Kenapa hanya 4 slot" sub="Bukan 30 VT/hari seperti di sheet">
            <ul className="space-y-2 text-[11.3px] leading-relaxed text-mute">
              <li>
                <span className="font-semibold text-slate-200">Sheet menulis target 30 VT/hari</span>, tapi realisasi
                tertinggi yang tercatat 12/hari dan mediannya 1–6. Target itu tidak pernah tercapai.
              </li>
              <li>
                <span className="font-semibold text-slate-200">Slot 00.30–04.45</span> dipakai di sheet, padahal di jam
                itu tidak ada audiens belanja. Yang dipakai di sini hanya jam yang terbukti dari lampiran statistik.
              </li>
              <li>
                <span className="font-semibold text-slate-200">4 slot × 12 akun</span> = 48 peluang tayang/hari tanpa
                memaksa satu akun mengunggah berkali-kali.
              </li>
            </ul>
          </Panel>

          <Panel title="Status 5 hari ke belakang" sub="Untuk melihat pola bolong">
            <div className="space-y-1.5">
              {Array.from({ length: 5 }, (_, i) => geserTanggal(pilihan, -4 + i)).map((tgl) => {
                const s = ringkasJadwal(semua.filter((x) => x.tanggal === tgl))
                return (
                  <div key={tgl} className="flex items-center gap-2 text-[11px]">
                    <span className="w-[74px] shrink-0 text-mute2">{namaHari(tgl)}</span>
                    <div className="h-[5px] flex-1 overflow-hidden rounded-full bg-ink-700">
                      <div
                        className={`h-full rounded-full ${s.pct === 100 ? 'bg-brand' : s.pct >= 50 ? 'bg-amber' : 'bg-rose'}`}
                        style={{ width: `${Math.max(4, s.pct)}%` }}
                      />
                    </div>
                    <span className="num w-8 text-right font-semibold">{s.terpenuhi}/{s.total}</span>
                  </div>
                )
              })}
            </div>
            <p className="mt-2.5 text-[10.5px] leading-relaxed text-mute2">
              Hari tanpa konten tercatat akan tampil merah. Ini yang membuat “sudah upload” tidak bisa diklaim tanpa bukti.
            </p>
          </Panel>
        </div>
      </div>
    </div>
  )
}
