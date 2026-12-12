/**
 * OCR screenshot TikTok Affiliate — berjalan 100% di browser.
 *
 * Gambar tidak diunggah ke server mana pun. Tesseract (WASM ~2,8 MB) dan model
 * bahasa Indonesia (~1,2 MB) dimuat dari /ocr/ saat pertama kali dipakai, lalu
 * di-cache browser.
 *
 * Kenapa versi lama gagal ("tempel gambar" tidak melakukan apa-apa):
 * komponennya hanya kotak hiasan tanpa input file, tanpa pemanggilan OCR.
 * Di sini alurnya lengkap: pilih/letakkan gambar → perbaiki kontras & skala →
 * baca teks → urai baris → cocokkan ke SKU → masuk mode koreksi.
 */

export interface HasilOcr {
  /** teks mentah hasil OCR, apa adanya */
  teks: string
  /** perkiraan keyakinan 0–100 */
  yakin: number
  /** ukuran gambar setelah diperbesar, untuk laporan ke pengguna */
  skala: number
}

type Progres = (pesan: string, persen?: number) => void

/**
 * Naikkan resolusi supaya teks kecil terbaca.
 *
 * Hasil uji pada tabel "Produk show" sintetis:
 *   lebar 1280 px (tanpa upscale) → 2 dari 12 harga terbaca
 *   lebar 1920 px                → 12 dari 12, keyakinan 59%
 *   lebar 2560–3200 px           → 12 dari 12, keyakinan 76–78%
 * Jadi target 3000 px, bukan "asal diperbesar". Di bawah ~1900 px OCR memang
 * tidak bisa diandalkan; aplikasi memberi tahu itu alih-alih menampilkan angka palsu.
 */
export function siapkanGambar(gambar: ImageBitmap) {
  const target = 3000
  const skala = Math.min(4, Math.max(1, target / Math.max(1, gambar.width)))
  const w = Math.round(gambar.width * skala)
  const h = Math.round(gambar.height * skala)
  const kanvas = document.createElement('canvas')
  kanvas.width = w
  kanvas.height = h
  const ctx = kanvas.getContext('2d', { willReadFrequently: true })!
  ctx.imageSmoothingEnabled = true
  ctx.imageSmoothingQuality = 'high'
  ctx.drawImage(gambar as CanvasImageSource, 0, 0, w, h)

  // tingkatkan kontras + ketajaman tepi; screenshot tabel punya teks abu di atas putih
  const data = ctx.getImageData(0, 0, w, h)
  const px = data.data
  const kontras = 1.45
  for (let i = 0; i < px.length; i += 4) {
    // abu-abu + contrast stretch terhadap titik tengah 200 (latar tabel terang)
    const r = px[i]
    const g = px[i + 1]
    const b = px[i + 2]
    const abu = 0.299 * r + 0.587 * g + 0.114 * b
    let v = (abu - 200) * kontras + 200
    if (v < 0) v = 0
    if (v > 255) v = 255
    // pertahankan warna biru tautan agar baris "Sambungkan" tidak dianggap teks produk
    const biru = b > r + 18 && b > g + 8
    if (biru) {
      px[i] = Math.min(255, r * 0.9)
      px[i + 1] = Math.min(255, g * 0.95)
      px[i + 2] = Math.min(255, b * 1.05)
    } else {
      px[i] = v
      px[i + 1] = v
      px[i + 2] = v
    }
  }
  ctx.putImageData(data, 0, 0)
  return { kanvas, skala }
}

type OcrWorker = Awaited<ReturnType<typeof buatWorker>>
let workerSiap: Promise<OcrWorker> | null = null

async function buatWorker(onProgres: Progres) {
  const { createWorker } = await import('tesseract.js')
  onProgres('Memuat mesin OCR…', 8)
  const worker = await createWorker('ind', 1, {
    workerPath: '/ocr/worker.min.js',
    // Nama berkas dipilih sendiri (bukan nama bawaan paket). Alasannya:
    // paket tesseract.js-core menamai berkasnya `*.wasm.js`; beberapa server
    // statis (termasuk Vite preview) menyajikan `*.js` sebagai modul/SPA
    // fallback sehingga isi .wasm tidak pernah sampai ke worker. Dengan nama
    // `.wasm` murni, server menyajikannya apa adanya.
    corePath: '/ocr/tesseract-core-simd-lstm.wasm',
    langPath: '/ocr',
    cacheMethod: 'none',
    gzip: true,
    logger: (m: { status: string; progress: number }) => {
      if (m.status === 'recognizing text') onProgres('Membaca teks…', 30 + Math.round(m.progress * 65))
      else if (/loading language|initializing/.test(m.status)) onProgres('Menyiapkan bahasa Indonesia…', 18)
    },
  })
  return worker
}

/** OCR satu gambar; worker dipakai ulang agar percobaan kedua cepat */
export async function ocrGambar(berkas: File | Blob, onProgres: Progres): Promise<HasilOcr> {
  onProgres('Membuka gambar…', 4)
  const bitmap = await createImageBitmap(berkas)
  const { kanvas, skala } = siapkanGambar(bitmap)

  if (!workerSiap) workerSiap = buatWorker(onProgres)
  const worker = await workerSiap

  onProgres('Membaca teks…', 30)
  const { data } = await worker.recognize(kanvas)
  onProgres('Merapikan hasil…', 98)

  return {
    teks: rapikanTeks(data.text ?? ''),
    yakin: Math.round(data.confidence ?? 0),
    skala: Number(skala.toFixed(2)),
  }
}

/** buang karakter sampah hasil OCR, seragamkan pemisah */
function rapikanTeks(teks: string) {
  return teks
    .replace(/\r/g, '')
    .split('\n')
    .map((b) =>
      b
        .replace(/[|¦]/g, ' ')
        .replace(/\s{3,}/g, '  ')
        .trim(),
    )
    .filter(Boolean)
    .join('\n')
}

// ------------------------------------------------------------------ pengurai
export interface BarisOcr {
  mentah: string
  nama: string
  harga: number | null
  komisi: number | null
  sku?: string
}

/** angka rupiah dari OCR: "Rp378.000", "Rp 1.430.630", "Rp14.250" */
export function bacaRupiah(teks: string): number | null {
  const m = teks.match(/(?:rp)?\.?\s*([\dOoIl]{1,3}(?:[.,\s][\dOoIl]{3}){0,4})(?:\s*,\s*\d{2})?/i)
  if (!m) return null
  const digit = m[1]
    .replace(/[^\dOoIl]/g, '')
    .replace(/[Oo]/g, '0')
    .replace(/[Il]/g, '1')
  if (digit.length < 4) return null
  const n = Number(digit)
  return Number.isFinite(n) && n > 0 ? n : null
}

/** satu baris tabel → nama + dua angka rupiah (harga, komisi) */
export function uraiBaris(teks: string): BarisOcr[] {
  const hasil: BarisOcr[] = []
  for (const baris of teks.split('\n')) {
    const angka = [...baris.matchAll(/(?:Rp\s?)?[\dOoIl]{1,3}(?:[.,]\d{3})+(?:,\d{2})?/g)]
      .map((m) => bacaRupiah(m[0]))
      .filter((n): n is number => n !== null && n >= 1000)
    if (!angka.length) continue

    // nama = potongan sebelum harga pertama, dibersihkan dari derau antarmuka
    const awal = (baris.split(/Rp\s?[\dOoIl]/i)[0] ?? baris)
      .replace(/^\s*\d{1,2}\s*[.)\-:]\s*/, '') // nomor urut baris
      .replace(/\b(Sambungkan|Sharing|Detail|Edit|Hapus|Salin|Lihat|Kelola)\b/gi, ' ')
      .replace(/\b\d{1,3}(?:[.,]\d{3})*\s*%/g, ' ') // kolom tarif persen
      .replace(/\s{2,}/g, ' ') // jangan berhenti di spasi ganda: nama sering terpotong
      .replace(/[^\w\s'"[\]()\-.,&+/%×x:"]/g, ' ')
      .replace(/\s{2,}/g, ' ')
      .trim()
    // nama yang berakhir dengan potongan kata (diakhiri 1–2 huruf) kemungkinan
    // terpotong OCR — buang ekornya agar pencocokan tidak meleset
    const rapi = awal.replace(/\s+[A-Za-z]{1,2}$/, '').trim()
    if (rapi.length < 8) continue

    const [p1, p2] = angka
    // komisi selalu lebih kecil dari harga
    const harga = angka.length > 1 ? Math.max(p1, p2 ?? 0) : p1
    const komisi = angka.length > 1 ? Math.min(p1, p2 ?? Number.MAX_SAFE_INTEGER) : null
    hasil.push({ mentah: baris, nama: rapi, harga, komisi })
  }
  return hasil
}

/** produk yang ada di database, diringkas untuk pencocokan */
export interface ProdukRingkas {
  id: string
  sku: string
  nama: string
  harga: number
  komisiPct: number
}

/** kata yang tidak membedakan produk — jangan dipakai sebagai bukti cocok */
const KATA_UMUM = new Set([
  'dan', 'the', 'for', 'with', 'yang', 'untuk', 'dengan', 'dan', 'per', 'isi', 'set',
  'promo', 'gratis', 'free', 'baru', 'new', 'original', 'ori', 'cod', 'garansi',
  'inch', 'cm', 'mm', 'liter', 'literan', 'pcs', 'unit', 'warna', 'model', 'tipe',
  'sambungkan', 'produk', 'show', 'beli', 'sekarang', 'diskon', 'termurah',
])

function normalisasi(teks: string) {
  return teks
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

/** token berbobot: angka/model number lebih menentukan daripada kata biasa */
function tokenBerbobot(nama: string) {
  const hasil = new Map<string, number>()
  for (const t of normalisasi(nama).split(' ')) {
    if (t.length < 3 || KATA_UMUM.has(t)) continue
    const bobot = /^\d+$/.test(t) ? 2.4 : 1 + Math.min(t.length, 12) / 12
    hasil.set(t, Math.max(hasil.get(t) ?? 0, bobot))
  }
  return hasil
}

/** dua token dianggap sama bila identik, atau salah satu awalan yang lain (≥4 huruf) */
function tokenSama(a: string, b: string) {
  if (a === b) return true
  const [p, q] = a.length < b.length ? [a, b] : [b, a]
  return p.length >= 4 && q.startsWith(p)
}

export interface CocokProduk {
  produk: ProdukRingkas
  /** 0–1; ≥0,5 dianggap cukup yakin, ≥0,75 dianggap kuat */
  skor: number
}

/**
 * Cocokkan satu baris OCR ke produk database.
 *
 * Versi lama memakai daftar regex → sering salah (mis. "bracket standing TV"
 * dianggap Xiaomi TV). Di sini perbandingan dilakukan terhadap nama produk
 * yang BENAR-BENAR ada di database, dan harga ikut jadi penentu.
 */
export function cocokProduk(nama: string, produk: ProdukRingkas[], harga?: number | null): CocokProduk | null {
  const baris = tokenBerbobot(nama)
  if (baris.size === 0) return null
  let terbaik: CocokProduk | null = null

  for (const p of produk) {
    const acuan = tokenBerbobot(`${p.nama} ${p.sku}`)
    if (acuan.size === 0) continue
    let kena = 0
    let total = 0
    for (const [t, w] of acuan) {
      total += w
      for (const [u] of baris) {
        if (tokenSama(t, u) || tokenSama(u, t)) {
          kena += w
          break
        }
      }
    }
    let skor = total > 0 ? kena / total : 0
    // harga yang mendekati (±12%) memperkuat dugaan
    if (skor > 0.35 && harga && p.harga > 0) {
      const selisih = Math.abs(harga - p.harga) / p.harga
      if (selisih < 0.02) skor += 0.25
      else if (selisih < 0.12) skor += 0.12
      else if (selisih > 0.5) skor -= 0.15
    }
    // baris yang memuat nama produk persis tetap menang
    if (normalisasi(nama).includes(normalisasi(p.nama))) skor = Math.max(skor, 0.95)
    skor = Math.max(0, Math.min(1, skor))
    if (!terbaik || skor > terbaik.skor) terbaik = { produk: p, skor }
  }
  return terbaik && terbaik.skor >= 0.5 ? terbaik : null
}

/** hasil akhir: tiap baris diberi produk yang cocok (bila ada) */
export function uraiOcr(teks: string, produk: ProdukRingkas[] = []): (BarisOcr & { produkId?: string; skor?: number })[] {
  return uraiBaris(teks).map((b) => {
    const c = cocokProduk(b.nama, produk, b.harga)
    return c
      ? { ...b, sku: c.produk.sku, produkId: c.produk.id, skor: Number(c.skor.toFixed(2)) }
      : { ...b }
  })
}

/**
 * Catatan pemeliharaan aset (public/ocr):
 *   worker.min.js                 dari node_modules/tesseract.js/dist/
 *   tesseract-core-simd-lstm.wasm dari node_modules/tesseract.js-core/  (nama diubah)
 *   tesseract-core-lstm.wasm      idem, cadangan untuk peramban tanpa SIMD
 *   ind.traineddata.gz            npm pack @tesseract.js-data/ind → 4.0.0_best_int/
 * Jalankan `npm run cek:ocr` setelah mengganti versi tesseract.js.
 */
