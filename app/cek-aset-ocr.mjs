/**
 * Memastikan aset OCR di public/ocr sesuai dengan yang diminta lib/ocr.ts.
 *
 * Kesalahan yang pernah terjadi: berkas disalin sebagai `*.wasm`, sementara
 * tesseract mencari `*.wasm.js` (atau sebaliknya), dan server statis
 * menyajikan nama `*.js` sebagai HTML SPA — OCR gagal tanpa pesan jelas.
 */
import fs from 'node:fs'

const kode = fs.readFileSync(new URL('./src/lib/ocr.ts', import.meta.url), 'utf8')
const ambil = (pola) => kode.match(pola)?.[1]
const wajib = [
  ambil(/workerPath:\s*'([^']+)'/),
  ambil(/corePath:\s*'([^']+)'/),
  '/ocr/ind.traineddata.gz',
].filter(Boolean)

let gagal = 0
for (const jalur of wajib) {
  const berkas = `public${jalur}`
  if (!fs.existsSync(berkas)) {
    console.error(`✗ hilang: ${berkas}`)
    gagal++
    continue
  }
  const ukuran = fs.statSync(berkas).size
  if (ukuran < 100_000) {
    console.error(`✗ terlalu kecil (${ukuran} byte): ${berkas}`)
    gagal++
    continue
  }
  console.log(`✓ ${berkas} ${(ukuran / 1024 / 1024).toFixed(2)} MB`)
}

const total = wajib.reduce((s, j) => s + (fs.existsSync(`public${j}`) ? fs.statSync(`public${j}`).size : 0), 0)
console.log(`total aset OCR: ${(total / 1024 / 1024).toFixed(2)} MB`)
process.exit(gagal ? 1 : 0)
