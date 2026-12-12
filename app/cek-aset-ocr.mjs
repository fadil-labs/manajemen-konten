/**
 * Memastikan aset OCR di public/ocr sesuai dengan yang diminta lib/ocr.ts.
 *
 * Kesalahan yang pernah terjadi: yang disalin hanya `*.wasm` tanpa loader
 * `*.wasm.js`. Tesseract memakai importScripts pada loader itu, lalu memuat
 * berkas .wasm bernama sama — jadi keduanya harus ada berpasangan.
 */
import fs from 'node:fs'

const kode = fs.readFileSync(new URL('./src/lib/ocr.ts', import.meta.url), 'utf8')
const ambil = (pola) => kode.match(pola)?.[1]
const loader = ambil(/corePath:\s*'([^']+)'/) // berkas .wasm.js
const pangkasJs = loader?.replace(/\.js$/, '') // pasangan .wasm-nya
const wajib = [
  ambil(/workerPath:\s*'([^']+)'/),
  loader,
  pangkasJs ? `${pangkasJs}` : null, // tesseract memuat .wasm dari nama loader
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
