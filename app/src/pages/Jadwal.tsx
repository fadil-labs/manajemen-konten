import { useEffect, useMemo, useState } from 'react'
import { useData } from '../lib/data'
import { dbAktif, pesanError } from '../lib/db'
import { sesiTulis } from '../lib/tulis'
import { isiJamTayang, tandaiTayang } from '../lib/repo'
import {
  TARGET_HARIAN,
  buatJadwal,
  geserTanggal,
  ringkasJadwal,
  tanggalLokal,
  type SlotJadwal,
  type StatusSlot,
} from '../lib/jadwal'
import { susunTugas, ringkasTugas } from '../lib/wajibUpload'
import { bangunAlur, type AlurProduk } from '../data/alurProduk'
import { useAlur } from '../lib/data'
import { rp, rpShort } from '../lib/format'
import { Badge, Panel } from '../components/ui'

const GAYA: Record<StatusSlot, { titik: string, chip: string, label: string }> = {
  terpenuhi: { titik: 'bg-brand', chip: 'border-brand/30 bg-brand/[0.09] text-brand', label: 'terpenuhi' },
  terlambat: { titik: 'bg-rose', chip: 'border-rose/30 bg-rose/[0.09] text-rose', label: 'terlambat' },
  sekarang: { titik: 'bg-amber', chip: 'border-amber/40 bg-amber/[0.12] text-amber', label: 'sekarang' },
  menunggu: { titik: 'bg-ink-600', chip: 'border-white/10 bg-white/[0.03] text-mute', label: 'menunggu' },
}

const namaHari = (tgl: string) =>
  new Date(tgl + 'T00:00:00').toLocaleDateString('id-ID', { weekday: 'short', day: 'numeric', month: 'short' })

export default function Jadwal({ onStudio }: { onStudio: (sku: string) => void }) {
  const { konten, status, muatUlang } = useData()
  const [pilihan, setPilihan] = useState(() => tanggalLokal(new Date()))
  const [aksi, setAksi] = useState<{ t: 'ok' | 'err' | 'proses'; m: string } | null>(null)
  const [panelSekarang, setPanelSekarang] = useState<string | null>(null)
  const { baris: alurDb } = useAlur()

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
  const bolehTulis = sesiTulis()

  // produk yang sudah tayang (bukti di arsip) tidak dijadwalkan lagi
  const sudahTayang = useMemo(() => {
    const set = new Set<string>()
    bangunAlur(
      alurDb.map((b) => ({
        kunci: b.kunci,
        tahap: (b.tahap as AlurProduk['tahap']) ?? undefined,
        linkProduk: b.link_produk ?? null,
        hargaRiil: b.harga_riil ?? null,
        komisiRiil: b.komisi_riil ?? null,
      })),
      konten,
    )
      .filter((a) => a.tahap === 'tayang')
      .forEach((a) => set.add(a.kunci))
    return set
  }, [alurDb, konten])

  const tugasHari = useMemo(() => susunTugas(hariIni, sudahTayang), [hariIni, sudahTayang])
  const tugasRingkas = ringkasTugas(tugasHari)
  const tugasSemua = useMemo(() => susunTugas(semua, sudahTayang), [semua, sudahTayang])

  // Konten di tanggal ini yang belum punya jam tayang. Selama jamnya kosong,
  // konten TIDAK BISA menutup slot — jadi ini harus terlihat, bukan disembunyikan.
  const tanpaJam = useMemo(
    () =>
      konten.filter(
        (k) => k.tayangPada === pilihan && k.id != null && (k.menitTayang === null || k.menitTayang === undefined),
      ),
    [konten, pilihan],
  )

  const isiJam = async (id: number, jam: string) => {
    const [h, m] = jam.split(':').map(Number)
    if (Number.isNaN(h) || Number.isNaN(m)) return
    setAksi({ t: 'proses', m: 'Menyimpan jam tayang…' })
    try {
      await isiJamTayang(id, h * 60 + m)
      setAksi({ t: 'ok', m: `Jam tayang disimpan (${jam}). Slot langsung dihitung ulang.` })
      muatUlang()
    } catch (e) {
      setAksi({ t: 'err', m: pesanError(e) })
    }
  }

  /**
   * Klik produk → Studio dengan produk itu terpilih.
   * `#studio/p24` membuat tujuan terlihat di URL: kalau pengguna me-refresh,
   * ia tetap mendarat di prompt yang sama, bukan di produk pertama.
   */
  const bukaStudio = (sku: string) => {
    onStudio(sku)
    window.history.replaceState(null, '', `#studio/${sku}`)
  }

  const strip = Array.from({ length: 8 }, (_, i) => geserTanggal(pilihan, i - 5))

  const simpanTayang = async (slot: SlotJadwal, produk: string, produkId?: string) => {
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
        produkId,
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
          <Badge tone={tugasRingkas.wajib > 0 ? 'warn' : 'ok'}>
            {tugasRingkas.wajib} produk wajib upload
          </Badge>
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
              {tugasHari.map((t) => {
                const s = t.slot
                const g = GAYA[s.status]
                const p = t.produk
                return (
                  <div key={s.id} className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <span className={`h-2 w-2 shrink-0 rounded-full ${g.titik}`} />
                      <div className="w-[52px] shrink-0">
                        <div className="num text-[13px] font-bold">{s.jam}</div>
                        <div className="text-[9.5px] uppercase text-mute2">{s.jenis}</div>
                      </div>
                      <div className="min-w-0 flex-1">
                        {s.konten ? (
                          <>
                            <div className="truncate text-[11.5px] font-medium text-slate-200">{s.konten.judul}</div>
                            <div className="truncate text-[10.5px] text-mute2">
                              tayang · {s.konten.akun} · slot ditutup oleh bukti
                            </div>
                          </>
                        ) : (
                          <>
                            <div className="truncate text-[11.5px] text-mute">{s.label}</div>
                            <div className="text-[10.5px] text-mute2">
                              {s.status === 'sekarang'
                                ? `Waktunya sekarang · sisa ${s.sisaMenit} menit`
                                : s.status === 'menunggu'
                                  ? `Dibuka ${s.sisaMenit ?? 0} menit lagi`
                                  : 'Tidak ada konten di jam ini'}
                            </div>
                          </>
                        )}
                      </div>
                      {s.status === 'terpenuhi' ? (
                        <span className={`shrink-0 rounded-md border px-2 py-1 text-[10px] font-semibold ${g.chip}`}>
                          terpenuhi
                        </span>
                      ) : p ? (
                        <button
                          className="btn btn-primary shrink-0 !px-2 !py-1 !text-[10.5px]"
                          onClick={() => bukaStudio(p.sku)}
                        >
                          Ambil prompt →
                        </button>
                      ) : (
                        <button
                          className="btn shrink-0 !px-2 !py-1 !text-[10.5px]"
                          onClick={() => setPanelSekarang(s.id)}
                        >
                          Catat tayang
                        </button>
                      )}
                    </div>

                    {/* ---- produk wajib upload ---- */}
                    {!s.konten && p && (
                      <div className="mt-2 rounded-xl border border-brand/25 bg-brand/[0.05] px-2.5 py-2">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className="chip bg-brand/15 text-[9px] text-brand ring-1 ring-brand/25">
                            wajib upload
                          </span>
                          <span className="text-[11.5px] font-semibold text-slate-100">{p.nama}</span>
                          {p.promptIds.length > 0 && (
                            <span className="text-[9.5px] text-mute2">
                              {p.promptIds.length} prompt · {p.promptIds.join(', ')}
                            </span>
                          )}
                        </div>
                        <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-[10px] text-mute2">
                          <span className="text-brand-2">{rp(p.komisiNominal)}/penjualan</span>
                          <span>{t.alasan}</span>
                          <span className="text-amber">{t.aksi}</span>
                        </div>
                        <div className="mt-2 flex flex-wrap gap-1.5">
                          <button
                            className="btn btn-primary !px-2.5 !py-1 !text-[10.5px]"
                            onClick={() => bukaStudio(p.sku)}
                          >
                            Buka prompt di Studio →
                          </button>
                          <button
                            className="btn !px-2 !py-1 !text-[10px]"
                            onClick={() => setPanelSekarang(s.id)}
                            title="Catat konten yang sudah benar-benar diunggah"
                          >
                            Sudah diunggah? catat
                          </button>
                        </div>
                      </div>
                    )}

                    {!s.konten && !p && (
                      <div className="mt-2 rounded-lg border border-white/[0.06] bg-ink-950/40 px-2.5 py-1.5 text-[10px] text-mute2">
                        {t.alasan} — {t.aksi}
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
            <div className="border-t border-white/[0.06] px-4 py-2.5 text-[10.5px] leading-relaxed text-mute2">
              Slot ditutup oleh bukti, bukan centang. Produk di kartu hijau dipilih otomatis dari tier inti lebih dulu,
              satu produk maksimal sekali per hari.
            </div>
          </Panel>

          {panelSekarang && (
            <Panel
              title="Konten apa yang baru tayang?"
              sub="Yang ditandai harus konten yang benar-benar sudah diunggah — ini bukti, bukan rencana"
            >
              <div className="space-y-2">
                <div className="grid gap-2 sm:grid-cols-2">
                  {(() => {
                    const t = tugasSemua.find((x) => x.slot.id === panelSekarang)
                    const daftar = [
                      ...(t?.produk ? [t.produk] : []),
                      ...tugasSemua
                        .filter((x) => x.produk && x.produk.kunci !== t?.produk?.kunci)
                        .slice(0, 5)
                        .map((x) => x.produk!),
                    ]
                    return daftar.map((p) => (
                      <button
                        key={p.kunci}
                        onClick={() => {
                          const s = hariIni.find((x) => x.id === panelSekarang) ?? t?.slot
                          if (s) void simpanTayang(s, p.nama, p.idKandidat)
                        }}
                        className="rounded-xl border border-white/[0.08] bg-white/[0.02] px-2.5 py-2 text-left transition hover:border-brand/30 hover:bg-brand/[0.05]"
                      >
                        <div className="truncate text-[11.5px] font-medium">{p.nama}</div>
                        <div className="mt-0.5 text-[10px] text-mute2">
                          {p.tier} · {p.promptIds.length} prompt · {rpShort(p.komisiNominal)}
                        </div>
                      </button>
                    ))
                  })()}
                </div>                <button className="btn w-full !text-[11px]" onClick={() => setPanelSekarang(null)}>
                  Batal
                </button>
              </div>
            </Panel>
          )}
        </div>

        {/* ---------------- kolom kanan ---------------- */}
        <div className="space-y-4">
          <Panel title="Kerjakan sekarang" sub="Slot terdekat + produk yang harus diunggah">
            {(() => {
              const t =
                tugasSemua.find((x) => !x.selesai && x.slot.status === 'sekarang') ??
                tugasSemua.find((x) => !x.selesai && x.slot.status === 'menunggu') ??
                tugasSemua.find((x) => !x.selesai)
              if (!t) return <p className="text-[11.5px] text-mute">Semua slot pada rentang ini terpenuhi.</p>
              return (
                <div>
                  <div className="flex items-baseline gap-2">
                    <span className="num text-[26px] font-bold tracking-tight">{t.slot.jam}</span>
                    <span className="text-[11.5px] text-mute">{namaHari(t.slot.tanggal)}</span>
                    <span
                      className={`ml-auto rounded-md border px-2 py-0.5 text-[10px] font-semibold ${GAYA[t.slot.status].chip}`}
                    >
                      {GAYA[t.slot.status].label}
                    </span>
                  </div>
                  <p className="mt-1 text-[11.5px] leading-relaxed text-mute">
                    {t.slot.status === 'sekarang'
                      ? `Jendela tayang masih ${t.slot.sisaMenit} menit.`
                      : t.slot.status === 'terlambat'
                        ? 'Slot ini sudah lewat tanpa konten. Isi slot berikutnya atau tandai susulan.'
                        : `Slot dibuka ${t.slot.sisaMenit ?? 0} menit lagi.`}
                  </p>

                  {t.produk ? (
                    <div className="mt-2.5 rounded-xl border border-brand/25 bg-brand/[0.06] p-2.5">
                      <div className="label">Produk wajib upload</div>
                      <div className="mt-0.5 text-[12px] font-semibold text-slate-100">{t.produk.nama}</div>
                      <div className="mt-0.5 text-[10.5px] text-mute2">
                        {t.alasan} · {rp(t.produk.komisiNominal)}/penjualan
                      </div>
                      <div className="mt-1 text-[10px] text-amber">{t.aksi}</div>
                      <button
                        className="btn btn-primary mt-2 w-full !py-1.5 !text-[11px]"
                        onClick={() => bukaStudio(t.produk!.sku)}
                      >
                        Buka {t.produk.promptIds.length} prompt di Studio →
                      </button>
                    </div>
                  ) : (
                    <p className="mt-2 rounded-lg bg-white/[0.03] px-2.5 py-2 text-[10.5px] text-mute2">
                      {t.alasan} — {t.aksi}
                    </p>
                  )}

                  <div className="mt-3 space-y-1.5">
                    {['Buka prompt produk di Studio', 'Rekam sesuai naskah 10/15 detik', 'Upload, lalu klik Tandai tayang'].map(
                      (x, i) => (
                        <div key={x} className="flex items-start gap-2 text-[11px] text-mute">
                          <span className="num mt-[1px] grid h-4 w-4 shrink-0 place-items-center rounded bg-brand/12 text-[9px] font-bold text-brand">
                            {i + 1}
                          </span>
                          {x}
                        </div>
                      ),
                    )}
                  </div>
                </div>
              )
            })()}
          </Panel>

          <Panel title="Daftar wajib upload hari ini" sub="Urut jam, dipilih dari tier inti lebih dulu">
            {tugasHari.filter((t) => t.produk).length === 0 ? (
              <p className="text-[11.5px] text-mute">Tidak ada slot yang butuh produk baru hari ini.</p>
            ) : (
              <div className="space-y-1.5">
                {tugasHari
                  .filter((t) => t.produk)
                  .map((t) => (
                    <button
                      key={t.slot.id}
                      onClick={() => bukaStudio(t.produk!.sku)}
                      className="flex w-full items-center gap-2 rounded-lg border border-white/[0.07] bg-ink-900/50 px-2.5 py-1.5 text-left transition hover:border-brand/30 hover:bg-brand/[0.05]"
                    >
                      <span className="num w-10 shrink-0 text-[11px] font-bold text-slate-200">{t.slot.jam}</span>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-[11px] text-slate-200">{t.produk!.nama}</span>
                        <span className="block text-[9.5px] text-mute2">
                          {t.produk!.tier} · {t.produk!.promptIds.join(', ')}
                        </span>
                      </span>
                      <span className="shrink-0 text-[9.5px] text-brand">Studio →</span>
                    </button>
                  ))}
              </div>
            )}
            <div className="mt-2.5 border-t border-white/[0.06] pt-2 text-[10px] leading-relaxed text-mute2">
              Potensi komisi bila semua slot terisi dan masing-masing menghasilkan 1 penjualan:{' '}
              <span className="num font-semibold text-brand">{rp(tugasRingkas.potensiKomisi)}</span>
              {tugasRingkas.inti > 0 && <> · {tugasRingkas.inti} slot tier inti</>}
            </div>
          </Panel>

          {tanpaJam.length > 0 && (
            <Panel
              title={`${tanpaJam.length} konten tanpa jam tayang`}
              sub="Slot hanya bisa tertutup kalau jam tayangnya tercatat — isi jamnya di sini"
            >
              <div className="space-y-1.5">
                {tanpaJam.map((k) => (
                  <div
                    key={k.id}
                    className="flex flex-wrap items-center gap-2 rounded-lg border border-amber/25 bg-amber/[0.05] px-2.5 py-1.5"
                  >
                    <span className="min-w-0 flex-1 truncate text-[11px] text-slate-200">{k.judul}</span>
                    <span className="text-[9.5px] text-mute2">@{k.akun}</span>
                    <input
                      type="time"
                      defaultValue="11:00"
                      className="input !w-24 !px-2 !py-1 !text-[11px]"
                      onChange={(e) => {
                        const jam = e.currentTarget.value
                        if (jam) void isiJam(k.id as number, jam)
                      }}
                    />
                  </div>
                ))}
              </div>
              <p className="mt-2 text-[10.5px] leading-relaxed text-mute2">
                Pilih jam tayang sebenarnya. Begitu tersimpan, konten itu langsung dipasangkan ke slot
                terdekat (toleransi ±70 menit) dan slot berubah jadi hijau.
              </p>
            </Panel>
          )}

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
