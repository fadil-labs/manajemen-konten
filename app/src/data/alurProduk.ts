import { peluangBerskor2, tier, tarifRiil } from './risetPasar'
import { katalog } from './katalog'
import { kandidat } from './kandidat'
import { promptUntuk, skuKeId } from './prompts'
import { produkRencana } from './rencanaRiset'

/**
 * ALUR PRODUK — dari "peluang di internet" sampai "konten tayang".
 *
 * Kenapa file ini ada: hasil riset sebelumnya hanya menampilkan daftar, tanpa
 * menyimpan keadaan. Akibatnya pertanyaan "peluang ini sudah saya kerjakan
 * sampai mana?" tidak bisa dijawab, dan link produk tidak punya tempat.
 *
 * Lima tahap, dan tiap tahap punya SATU bukti yang wajib ada. Bukan centang:
 *
 *   1. peluang      → belum ada apa-apa selain catatan riset
 *   2. dicek        → BUKTI: harga & komisi dari layar Affiliate Center (verifikasi_produk)
 *   3. dikatalogkan → BUKTI: baris produk di database + nomor baris di katalog
 *   4. siap         → BUKTI: minimal 1 prompt yang siap direkam
 *   5. tayang       → BUKTI: konten di arsip dengan tanggal tayang
 *
 * Aturan penting: tahap TIDAK boleh melompati bukti. Produk yang belum punya
 * tarif riil tidak bisa masuk "dikatalogkan" hanya karena tombolnya diklik —
 * di UI, tombolnya memang tidak muncul.
 */

export type Tahap = 'peluang' | 'dicek' | 'dikatalogkan' | 'siap' | 'tayang'

export const URUTAN_TAHAP: Tahap[] = ['peluang', 'dicek', 'dikatalogkan', 'siap', 'tayang']

export const tahapMeta: Record<
  Tahap,
  { label: string; ringkas: string; tone: 'mute' | 'warn' | 'info' | 'ok' | 'violet'; bukti: string }
> = {
  peluang: {
    label: 'Peluang',
    ringkas: 'dari riset, belum dicek',
    tone: 'mute',
    bukti: 'hanya catatan riset',
  },
  dicek: {
    label: 'Dicek',
    ringkas: 'tarif & link sudah dari layar',
    tone: 'warn',
    bukti: 'harga + komisi + link produk',
  },
  dikatalogkan: {
    label: 'Dikatalogkan',
    ringkas: 'sudah jadi produk di katalog',
    tone: 'info',
    bukti: 'baris katalog / produk database',
  },
  siap: {
    label: 'Siap direkam',
    ringkas: 'prompt sudah ada',
    tone: 'ok',
    bukti: 'minimal 1 prompt',
  },
  tayang: {
    label: 'Tayang',
    ringkas: 'sudah ada konten di arsip',
    tone: 'violet',
    bukti: 'konten dengan tanggal tayang',
  },
}

/** data yang disimpan pengguna (bisa dari database; kalau kosong pakai turunan) */
export interface AlurSimpan {
  kunci: string
  tahap?: Tahap
  linkProduk?: string | null
  hargaRiil?: number | null
  komisiRiil?: number | null
  komisiPctRiil?: number | null
  jumlahPesaing?: number | null
  sellerIklan?: boolean | null
  catatan?: string | null
  dicekPada?: string | null
}

export interface LangkahAlur {
  tahap: Tahap
  selesai: boolean
  /** bisa dikerjakan sekarang? false = terkunci karena tahap sebelumnya belum */
  bisa: boolean
  /** apa yang harus dilakukan, ditulis sebagai perintah */
  aksi: string
  /** tujuan tombol: 'verifikasi' | 'katalog' | 'studio' | 'jadwal' | 'beli' */
  ke?: 'verifikasi' | 'katalog' | 'studio' | 'jadwal' | 'beli'
  /** argumen untuk tujuan, mis. sku untuk studio */
  arg?: string
}

export interface AlurProduk {
  kunci: string
  nama: string
  kategori: string
  skor: number
  tier: ReturnType<typeof tier>
  /** nomor baris katalog.ts yang sudah ada (kalau ada) */
  katalogNo?: number
  /** SKU yang dipakai Studio Video */
  sku?: string
  idKandidat?: string
  promptIds: string[]
  tahap: Tahap
  langkah: LangkahAlur[]
  linkProduk?: string | null
  dicekPada?: string | null
  /** kejanggalan yang perlu dibetulkan, bukan sekadar catatan */
  kejanggalan?: string[]
}

/**
 * Pemetaan peluang riset → SKU Studio Video.
 *
 * Kenapa tidak memakai satu-satunya SKU yang ketemu lewat id kandidat: beberapa
 * peluang memakai id kandidat yang sama dengan produk LAIN (mis. kasur Inoac
 * memakai k16, yang di Studio berisi Avenco). Di sini SKU ditulis eksplisit,
 * sehingga "Buka prompt" selalu membuka produk yang benar.
 */
export const peluangKeSku: Record<string, string> = {
  r01: 'LEMARI-PANDORA-120',
  r02: 'KSR-INOAC-D23',
  r03: 'SOFA-DOOMIS-3S',
  r04: 'MEJA-GTG-120',
  r05: 'KURSI-VELOMAX',
  r06: 'RAK-NAIBA-5S',
  r07: 'LAMPU-SENSOR-LED',
  r08: 'RAK-SUDUT-4T',
  r09: '', // organizer bawah wastafel — belum ada prompt
  r10: '', // penjepit seprai — belum ada prompt
  r11: 'MESIN-CUCI-MINI',
  r12: '',
  r13: '', // meja rotan sengaja tidak dibuatkan prompt
  r14: 'SOSEKI-SOY-10',
  r15: 'VACUUM-KASUR-UV',
  r16: 'LEMARI-PLASTIK-4T',
  r17: 'SINK-FOGFIT',
  r18: '',
}

/** berapa konten tayang yang sudah memakai produk ini (dari arsip) */
export interface KontenRingkas {
  judul: string
  produkId?: string | null
  tayangPada?: string | null
}

function adaKonten(namaProduk: string, konten: KontenRingkas[]) {
  const kata = namaProduk
    .toLowerCase()
    .replace(/[^a-z0-9 ]/g, ' ')
    .split(/\s+/)
    .filter((w) => w.length >= 4)
    .slice(0, 3)
  if (!kata.length) return false
  return konten.some((k) => {
    const j = (k.judul ?? '').toLowerCase()
    return kata.every((w) => j.includes(w))
  })
}

/**
 * Bangun alur lengkap. `simpan` berisi hasil verifikasi dari database;
 * kalau kosong, tahap diturunkan dari bukti yang memang sudah ada di app.
 */
export function bangunAlur(simpan: AlurSimpan[] = [], konten: KontenRingkas[] = []): AlurProduk[] {
  const peta = new Map(simpan.map((s) => [s.kunci, s]))

  return peluangBerskor2.map((p) => {
    const s = peta.get(p.id)
    const riil = tarifRiil(p)
    // pilih baris katalog yang benar-benar memuat produk ini (bukan sekadar
    // baris pertama) — supaya "Buka katalog" membuka produk yang tepat.
    const katalogNo = (riil.find((k) => k.nama === p.nama) ?? riil[0])?.no
    const sku = peluangKeSku[p.id] ?? ''
    const promptIds = sku ? promptUntuk(sku).map((x) => x.id) : []

    // tahap tertinggi yang BUKTINYA ada
    const punyaTarifLayar = !!s?.komisiRiil && !!s?.hargaRiil
    const punyaKatalog = !!katalogNo
    const punyaPrompt = promptIds.length > 0
    const sudahTayang = adaKonten(p.nama, konten)

    let tahap: Tahap = 'peluang'
    if (punyaTarifLayar) tahap = 'dicek'
    if (punyaTarifLayar && punyaKatalog) tahap = 'dikatalogkan'
    if (punyaTarifLayar && punyaPrompt) tahap = 'siap'
    // produk yang tarifnya sudah riil dari akun sendiri tidak perlu "dicek" lagi
    if (!punyaTarifLayar && riil.length > 0) {
      tahap = punyaPrompt ? 'siap' : 'dikatalogkan'
    }
    if (sudahTayang) tahap = 'tayang'

    // kalau pengguna menyimpan tahap manual yang lebih rendah, hormati
    if (s?.tahap && URUTAN_TAHAP.indexOf(s.tahap) < URUTAN_TAHAP.indexOf(tahap)) {
      tahap = s.tahap
    }

    const iTahap = URUTAN_TAHAP.indexOf(tahap)

    const langkah: LangkahAlur[] = [
      {
        tahap: 'dicek',
        selesai: iTahap >= 1 && (punyaTarifLayar || riil.length > 0),
        bisa: true,
        aksi: punyaTarifLayar
          ? 'Tarif & link sudah tersimpan'
          : riil.length > 0
            ? 'Tarif sudah riil dari katalog — cukup tempel link produk'
            : 'Buka produk di Affiliate Center, catat harga + komisi + link',
        ke: 'verifikasi',
      },
      {
        tahap: 'dikatalogkan',
        selesai: iTahap >= 2,
        bisa: iTahap >= 1,
        aksi: katalogNo
          ? `Sudah ada di katalog baris #${katalogNo}`
          : 'Tambahkan ke katalog (harga & komisi riil wajib terisi)',
        ke: 'katalog',
      },
      {
        tahap: 'siap',
        selesai: iTahap >= 3,
        bisa: iTahap >= 2,
        aksi: promptIds.length
          ? `${promptIds.length} prompt siap: ${promptIds.join(', ')}`
          : 'Belum ada prompt — pakai produk sejenis atau tulis naskah baru',
        ke: promptIds.length ? 'studio' : undefined,
        arg: sku || undefined,
      },
      {
        tahap: 'tayang',
        selesai: iTahap >= 4,
        bisa: iTahap >= 3,
        aksi: sudahTayang ? 'Sudah ada konten di arsip' : 'Ambil slot di Jadwal Upload, lalu tandai tayang',
        ke: 'jadwal',
      },
    ]

    const kejanggalan: string[] = []
    // Tahap sudah lewat "dicek" tapi link belum ada. Ini bukan error — tarif
    // bisa datang dari screenshot katalog — tapi tetap harus ditutup, karena
    // tanpa link tidak ada yang bisa diklik pembeli.
    if (URUTAN_TAHAP.indexOf(tahap) >= 1 && !s?.linkProduk) {
      kejanggalan.push('Link produk belum ada')
    }
    if (URUTAN_TAHAP.indexOf(tahap) >= 3 && !promptIds.length) {
      kejanggalan.push('Siap tapi belum ada prompt')
    }
    if (punyaTarifLayar && s?.komisiPctRiil !== null && s?.komisiPctRiil !== undefined) {
      const beda = Math.abs(Number(s.komisiPctRiil) - ((s.komisiRiil! / s.hargaRiil!) * 100))
      if (beda > 0.2) kejanggalan.push('Persentase tidak cocok dengan harga ÷ komisi')
    }

    return {
      kunci: p.id,
      nama: p.nama,
      kategori: p.kategori,
      skor: p.skor,
      tier: tier(p),
      katalogNo,
      sku: sku || undefined,
      idKandidat: sku ? skuKeId[sku] : undefined,
      promptIds,
      tahap,
      langkah,
      linkProduk: s?.linkProduk ?? null,
      dicekPada: s?.dicekPada ?? null,
      kejanggalan: kejanggalan.length ? kejanggalan : undefined,
    }
  })
}

/** ringkasan untuk badge & progres */
export function ringkasAlur(alur: AlurProduk[]) {
  const per: Record<Tahap, number> = { peluang: 0, dicek: 0, dikatalogkan: 0, siap: 0, tayang: 0 }
  alur.forEach((a) => per[a.tahap]++)
  const total = alur.length
  const selesai = per.tayang
  return {
    per,
    total,
    selesai,
    pct: total ? Math.round((selesai / total) * 100) : 0,
    /** yang paling mendesak: tahap terendah dari produk tier inti */
    intiTertinggal: alur.filter((a) => a.tier === 'inti' && a.tahap !== 'tayang'),
  }
}

/**
 * Enam langkah pemakaian yang ditampilkan di UI sebagai panduan.
 * Ditulis sebagai perintah, bukan deskripsi — supaya bisa diikuti tanpa berpikir.
 */
export const langkahPakai: {
  no: number
  judul: string
  di: string
  hasil: string
  catatan: string
  /** tujuan tombol pintas: membuka tab/produk yang tepat untuk langkah ini */
  ke: { tab?: 'alur' | 'peluang' | 'kandidat' | 'rencana'; halaman?: 'katalog' | 'jadwal' | 'studio'; produk?: string }
}[] = [
  {
    no: 1,
    judul: 'Buka peluang, salin link produk',
    di: 'Riset Produk → Detail produk',
    hasil: 'link + harga + komisi riil tersimpan per produk',
    catatan: 'Tanpa dua angka dari layar, produk tidak bisa naik tahap. Ini sengaja.',
    ke: { tab: 'peluang' },
  },
  {
    no: 2,
    judul: 'Verifikasi 3 menit',
    di: 'Riset Produk → tombol Verifikasi',
    hasil: 'tahap jadi "dicek", angka benchmark diganti angka layar',
    catatan: 'Kalau tarif beda dari riset, angka layar yang menang.',
    ke: { tab: 'alur' },
  },
  {
    no: 3,
    judul: 'Tambahkan ke katalog',
    di: 'Katalog & Tarif → Tambah produk',
    hasil: 'produk punya baris katalog + tarif tersimpan',
    catatan: 'Dari sini produk ikut dihitung di statistik katalog.',
    ke: { halaman: 'katalog' },
  },
  {
    no: 4,
    judul: 'Ambil prompt',
    di: 'Studio Video (dari tombol "Buka prompt")',
    hasil: 'naskah 10/15 detik + prompt AI siap tempel',
    catatan: 'Produk tanpa prompt tetap boleh direkam, tapi tidak masuk jadwal wajib.',
    ke: { halaman: 'studio' },
  },
  {
    no: 5,
    judul: 'Ambil slot di Jadwal',
    di: 'Jadwal Upload → Wajib upload hari ini',
    hasil: 'slot menunjukkan produk mana yang harus diunggah',
    catatan: 'Jadwal mengurutkan produk tier inti lebih dulu.',
    ke: { halaman: 'jadwal' },
  },
  {
    no: 6,
    judul: 'Tandai tayang',
    di: 'Jadwal Upload → Tandai tayang',
    hasil: 'slot tertutup + tahap produk jadi "tayang"',
    catatan: 'Hanya bukti konten di arsip yang menutup slot, bukan centang.',
    ke: { halaman: 'jadwal' },
  },
]

/* ------------------------------------------------------------------ bantuan */

/** produk database (katalog) yang belum punya peluang riset — untuk audit */
export function katalogTanpaPeluang() {
  const dipakai = new Set(
    peluangBerskor2.flatMap((p) => tarifRiil(p).map((k) => k.no)),
  )
  return katalog.filter((k) => !dipakai.has(k.no))
}

/** peluang yang SKU-nya belum ada di daftar kandidat (cek integritas) */
export function cekIntegritas() {
  const masalah: string[] = []
  for (const [kunci, sku] of Object.entries(peluangKeSku)) {
    if (!sku) continue
    if (!skuKeId[sku]) masalah.push(`${kunci}: SKU ${sku} tidak terdaftar di skuKeId`)
    if (!kandidat.some((k) => k.id === skuKeId[sku])) masalah.push(`${kunci}: id ${skuKeId[sku]} tidak ada di kandidat`)
  }
  return masalah
}

/** rekomendasi urutan kerja: tier inti dulu, lalu skor */
export function urutanKerja(alur: AlurProduk[]) {
  const bobotTier = { inti: 0, pendukung: 1, pelengkap: 2 }
  return [...alur].sort((a, b) => bobotTier[a.tier] - bobotTier[b.tier] || b.skor - a.skor)
}

/** dipakai halaman Rencana: produk yang dijadwalkan pekan ini */
export function produkPekanIni() {
  return produkRencana().filter((r) => r.tier === 'inti' || r.tier === 'pendukung')
}
