/**
 * PROMPT MULTI-GENERATOR + REFERENSI VISUAL
 *
 * Tujuan: satu brief yang bisa ditempel ke Veo 3.1, Kling 3.0, Sora-style,
 * Runway, atau Seedance — tanpa diedit ulang — dan hasil visualnya tetap
 * menyerupai produk aslinya.
 *
 * Kenapa perlu dipisah dari `prompts.ts`:
 *  - `prompts.ts` menyimpan naskah per produk (apa yang dikatakan).
 *  - File ini menyusun PROMPT TEKNIS: satu shot, satu gerakan kamera, satu
 *    aksi, plus blok "preserve" dan daftar referensi gambar. Itu format yang
 *    dipakai generator video sekarang.
 *
 * Dasar riset (Des 2026):
 *  - Veo 3.1: struktur Cinematography → Subject → Action → Context → Style,
 *    lalu baris audio terpisah (dialogue "..." / SFX: / Ambient:). Menerima
 *    sampai 3 reference image (Ingredients to Video) — dipakai untuk
 *    mengunci wajah model + bentuk produk + suasana ruangan.
 *  - Kling 3.0: image-to-video adalah mode terkuatnya untuk akurasi produk.
 *    Prompt image-to-video hanya menyebut GERAKAN dan KAMERA, bukan
 *    mendeskripsikan ulang gambar. Satu gerakan kamera per klip, plus
 *    "camera locked off" untuk mencegah drift.
 *  - Sora-style: narasi adegan + blok Cinematography/Actions/Dialogue/Sound.
 *  - Semua model: teks di dalam video TIDAK bisa diandalkan → display text
 *    ditambahkan di editing. Ini sebabnya prompt meminta "no text overlays".
 */

/** platform generator yang didukung */
export type Generator = 'veo' | 'kling' | 'sora' | 'runway' | 'seedance' | 'universal'

export interface MetaGenerator {
  id: Generator
  nama: string
  /** kekuatan utama yang relevan untuk konten affiliate */
  kuat: string
  /** jumlah gambar referensi yang bisa diunggah */
  refMaks: number | null
  /** hal yang harus diatur di UI, bukan di prompt */
  setelan: string
  /** catatan penting saat memakai prompt di generator ini */
  catatan: string
}

export const metaGenerator: MetaGenerator[] = [
  {
    id: 'veo',
    nama: 'Google Veo 3.1',
    kuat: 'Audio native (VO + SFX), vertikal 9:16, "Ingredients" 3 gambar referensi',
    refMaks: 3,
    setelan: 'Rasio 9:16 · durasi 8 dtk per klip · audio: nyalakan',
    catatan:
      'Kalau memakai 3 referensi, sebut perannya di prompt ("produk dari gambar 1, wajah dari gambar 2, ruangan dari gambar 3"). Tanpa itu model menebak sendiri.',
  },
  {
    id: 'kling',
    nama: 'Kling 3.0',
    kuat: 'Image-to-video paling akurat untuk produk; gerakan kamera presisi',
    refMaks: 3,
    setelan: 'Rasio 9:16 · mode Image-to-Video · 5–10 detik',
    catatan:
      'Pakai gambar produk sebagai frame pertama. Prompt-nya JANGAN mendeskripsikan ulang produk — cukup gerakan, kamera, dan apa yang harus tetap diam.',
  },
  {
    id: 'sora',
    nama: 'Sora-style (Veo/Kling/Seedance)',
    kuat: 'Narasi sinematik panjang, cocok untuk demo bertahap',
    refMaks: 1,
    setelan: 'Rasio 9:16 · 8–12 detik · satu adegan per klip',
    catatan:
      'Aplikasi Sora sudah ditutup (Sep 2026). Format prompt-nya tetap dipakai karena paling rapi untuk bercerita.',
  },
  {
    id: 'runway',
    nama: 'Runway Gen-4',
    kuat: 'Kontrol gerakan & kamera; image-to-video stabil',
    refMaks: 3,
    setelan: 'Rasio 9:16 · 5–10 detik · Image-to-Video',
    catatan: 'Runway paling toleran pada satu gerakan kamera. Jangan gabungkan orbit + zoom.',
  },
  {
    id: 'seedance',
    nama: 'Seedance 2.0',
    kuat: 'Multi-shot, beberapa karakter, 4K',
    refMaks: 9,
    setelan: 'Rasio 9:16 · multi-shot: nyalakan · 4K bila perlu',
    catatan: 'Bisa beberapa shot dalam satu prompt, tapi untuk affiliate satu shot per klip lebih aman.',
  },
  {
    id: 'universal',
    nama: 'Universal (aman semua)',
    kuat: 'Struktur 7 bagian: shot, subjek, aksi, latar, cahaya, gaya, audio',
    refMaks: 3,
    setelan: 'Rasio 9:16 · 8 detik · tanpa teks di dalam video',
    catatan: 'Kalau ragu harus pakai generator mana, tempel versi ini. Semua model membaca struktur yang sama.',
  },
]

/** slot referensi gambar yang perlu diunggah pengguna */
export interface SlotReferensi {
  kunci: 'produk-depan' | 'produk-sisi' | 'produk-detail' | 'model' | 'ruangan'
  label: string
  peran: string
  wajib: boolean
  /** jumlah minimal sudut untuk akurasi */
  minimal: number
  panduan: string
}

export const slotReferensi: SlotReferensi[] = [
  {
    kunci: 'produk-depan',
    label: 'Produk — tampak depan',
    peran: 'mengunci bentuk, warna, dan proporsi barang',
    wajib: true,
    minimal: 1,
    panduan:
      'Screenshot foto utama dari halaman produk (bukan foto iklan yang penuh teks). Latar polos, produk memenuhi 60% frame.',
  },
  {
    kunci: 'produk-sisi',
    label: 'Produk — tampak samping / 3-4',
    peran: 'mengunci ketebalan & siluet',
    wajib: false,
    minimal: 1,
    panduan: 'Sudut berbeda dari foto depan. Inilah yang membuat AI tidak "menipiskan" atau "memanjangkan" produk.',
  },
  {
    kunci: 'produk-detail',
    label: 'Produk — detail bahan/label',
    peran: 'mengunci tekstur dan label',
    wajib: false,
    minimal: 1,
    panduan: 'Close-up kain, jahitan, atau label merek. Tanpa ini, label sering berubah jadi tulisan acak.',
  },
  {
    kunci: 'model',
    label: 'Model / pemilik akun',
    peran: 'menjaga wajah tetap sama antar video',
    wajib: false,
    minimal: 1,
    panduan:
      'Foto wajah jelas, cahaya rata, tanpa filter berat. Untuk Kling/Veo, satu foto depan + satu 3/4 sudah cukup.',
  },
  {
    kunci: 'ruangan',
    label: 'Ruangan / latar',
    peran: 'mengunci suasana khas Indonesia di video',
    wajib: false,
    minimal: 1,
    panduan: 'Foto ruang tamu/kamar Anda sendiri. Ini yang membuat video terasa asli, bukan stok luar negeri.',
  },
]

// ---------------------------------------------------------------- struktur

/** satu shot = satu gerakan kamera, satu aksi. Bukan cerita penuh. */
export interface Shot {
  no: number
  /** durasi detik di dalam klip */
  durasi: number
  /** aksi yang bisa selesai dalam durasi itu */
  aksi: string
  kamera: string
  /** apa yang harus tetap diam — ini bagian yang paling sering dilupakan */
  tetap: string
}

export interface BriefVideo {
  /** produk yang dipakai */
  produk: string
  /** gambar referensi yang wajib ada */
  referensi: SlotReferensi['kunci'][]
  /** deskripsi fisik produk untuk pengunci identitas */
  identitasProduk: string
  shots: Shot[]
  /** cahaya & palet */
  cahaya: string
  /** gaya visual */
  gaya: string
  /** suara */
  audio: string
  /** hal yang tidak boleh muncul */
  larangan: string[]
}

// ------------------------------------------------------------- pembangun prompt

const labelRef = (k: SlotReferensi['kunci']) => {
  const m: Record<SlotReferensi['kunci'], string> = {
    'produk-depan': 'reference image 1 (product front)',
    'produk-sisi': 'reference image 2 (product side)',
    'produk-detail': 'reference image 3 (product detail)',
    model: 'the presenter face reference',
    ruangan: 'the room reference',
  }
  return m[k]
}

/** "a, b and c" — kalimat yang bisa dibaca manusia, bukan tempelan koma */
const gabung = (bagian: string[]) => {
  if (bagian.length === 0) return ''
  if (bagian.length === 1) return bagian[0]
  return `${bagian.slice(0, -1).join(', ')} and ${bagian[bagian.length - 1]}`
}

/** larangan ditulis positif setelah "Avoid:" — negasi ganda membingungkan model */
const hindari = (larangan: string[]) => larangan.join(', ')

/**
 * Veo 3.1 — urutan resmi: kamera → subjek → aksi → konteks → gaya, lalu audio.
 * Menyebut peran tiap gambar referensi secara eksplisit.
 */
export function promptVeo(b: BriefVideo, refs: SlotReferensi['kunci'][]): string {
  const s = b.shots[0]
  const refTeks =
    refs.length > 0
      ? `Use ${gabung(refs.map(labelRef))}. The product must match reference image 1 exactly: ${b.identitasProduk}.`
      : `The product is ${b.identitasProduk}.`
  return [
    `Vertical 9:16, 8 seconds.`,
    `Cinematography: ${s.kamera}.`,
    `Subject: ${refTeks}`,
    `Action: ${s.aksi}`,
    `Context: ${b.cahaya}. Indonesian home, realistic, not a studio.`,
    `Style: ${b.gaya}. Photorealistic, shot on smartphone with natural grain.`,
    `Constraints: ${s.tetap}. No text overlays, no added logos.`,
    `Avoid: ${hindari(b.larangan)}.`,
    `SFX: ${b.audio}. Ambient: quiet room tone. No subtitles, no music.`,
  ].join('\n')
}

/**
 * Kling 3.0 image-to-video — hanya gerakan & kamera; produk sudah ada di foto.
 */
export function promptKling(b: BriefVideo): string {
  const s = b.shots[0]
  return [
    `Image-to-video. Keep the product exactly as in the source image: ${b.identitasProduk}.`,
    `Motion: ${s.aksi}`,
    `Camera: ${s.kamera}`,
    `Keep still: ${s.tetap}.`,
    `Light: ${b.cahaya}.`,
    `Avoid: ${hindari(b.larangan)}.`,
    `One continuous shot, no cuts, no text overlays, 9:16 vertical, 8 seconds.`,
  ].join('\n')
}

/** Sora-style — narasi + blok teknis terpisah */
export function promptSora(b: BriefVideo): string {
  const s = b.shots[0]
  return [
    `${b.identitasProduk} in an Indonesian home, filmed vertically on a phone.`,
    `The product must match the attached reference photos exactly.`,
    ``,
    `Camera: ${s.kamera}`,
    `Action: ${s.aksi}`,
    `Setting: ${b.cahaya}`,
    `Look: ${b.gaya}, natural grain, no added text`,
    `Sound: ${b.audio}, ambient room tone, no music`,
    `Must stay unchanged: ${s.tetap}`,
    `Avoid: ${hindari(b.larangan)}`,
  ].join('\n')
}

/** Universal 7 bagian — paling aman kalau tidak tahu generator mana */
export function promptUniversal(b: BriefVideo): string {
  const s = b.shots[0]
  return [
    `Shot: ${s.kamera}, vertical 9:16, 8 seconds, single continuous take.`,
    `Subject: ${b.identitasProduk}. It must match the attached reference images exactly.`,
    `Action: ${s.aksi}`,
    `Setting: ${b.cahaya}. Indonesian home interior, lived-in.`,
    `Light: soft natural window light from the side, neutral white balance.`,
    `Style: ${b.gaya}, photorealistic, handheld smartphone realism, no text overlays.`,
    `Audio: ${b.audio}. No music, no narration.`,
    `Do not change: ${s.tetap}.`,
    `Avoid: ${hindari(b.larangan)}.`,
  ].join('\n')
}

export function promptUntukGenerator(b: BriefVideo, g: Generator, refs: SlotReferensi['kunci'][] = []): string {
  if (g === 'veo') return promptVeo(b, refs)
  if (g === 'kling') return promptKling(b)
  if (g === 'sora') return promptSora(b)
  if (g === 'runway') return promptKling(b) // Runway: struktur gerakan sama
  if (g === 'seedance') return promptUniversal(b)
  return promptUniversal(b)
}

// ---------------------------------------------------------------- template siap pakai

export type PilarKonten = 'demo-pakai' | 'before-after' | 'keberatan' | 'harga' | 'unboxing'

export interface TemplatePilar {
  id: PilarKonten
  nama: string
  /** masalah yang dijawab */
  dipakaiKarena: string
  /** contoh hook bahasa Indonesia */
  hook: string[]
  /** apa yang harus terlihat di 2 detik pertama */
  bukaDengan: string
  /** jebakan yang membuat video ini gagal */
  hatiHati: string
}

/**
 * Pilar disusun dari data riil: video yang menghasilkan komisi adalah
 * demo pakai barang + orang nyata, bukan montase produk.
 */
export const templatePilar: TemplatePilar[] = [
  {
    id: 'demo-pakai',
    nama: 'Demo pakai (orang nyata + barang nyata)',
    dipakaiKarena: 'Video yang menghasilkan 70% komisi akun ini berisi orang yang benar-benar memakai barangnya.',
    hook: ['Ini yang terjadi kalau dipakai tiap hari', 'Aku pakai ini 2 minggu, ini hasilnya', 'Coba lihat bedanya'],
    bukaDengan: 'Tangan model menyentuh produk — bukan produk sendirian di atas meja.',
    hatiHati: 'Jangan pakai wajah AI tanpa referensi foto. Wajah yang berubah antar video mematikan kepercayaan.',
  },
  {
    id: 'before-after',
    nama: 'Before / after ruangan',
    dipakaiKarena: 'Video "mengubah ruangan" mendapat GMV Rp 2,7 jt dari 78 tayangan — rasio terbaik di akun.',
    hook: ['Ruangan 3×3 sebelum & sesudah', 'Cuma ganti ini, kamar berubah', 'Dari sempit jadi begini'],
    bukaDengan: 'Ruangan kosong/berantakan, satu gerakan kamera mundur memperlihatkan skala.',
    hatiHati: 'Wajib rekam dua kondisi dengan sudut & cahaya sama, kalau beda hasilnya terlihat palsu.',
  },
  {
    id: 'keberatan',
    nama: 'Jawab keberatan pembeli',
    dipakaiKarena:
      'Komentar pembeli di akun ini berulang: "cod bisa neng", "kka itu kasur ukr n b". Keberatan itu yang menahan pembelian.',
    hook: ['Masih ragu? Ini jawabannya', 'Sebelum komplain, baca ini', '"Muat nggak?" — ini ukurannya'],
    bukaDengan: 'Model memegang meteran/penggaris di dekat produk — langsung menjawab ukuran.',
    hatiHati: 'Sebut angka ukuran di layar (display text), jangan andalkan audio saja.',
  },
  {
    id: 'harga',
    nama: 'Harga & nilai',
    dipakaiKarena: 'Tiket Rp 200–600 rb paling sering lunas; tiket >Rp 2 jt paling sering batal.',
    hook: ['Harga segini dapat apa?', 'Lebih murah dari yang kamu kira', 'Jangan beli yang mahal dulu'],
    bukaDengan: 'Produk di tangan, label harga ditutup tangan lalu dibuka (reveal).',
    hatiHati: 'Jangan menjanjikan diskon yang tidak ada — bikin pesanan batal.',
  },
  {
    id: 'unboxing',
    nama: 'Unboxing & cek fisik',
    dipakaiKarena: 'Menurunkan keraguan "barang tidak sesuai foto" — penyebab batal terbesar.',
    hook: ['Aku buka dulu sebelum kamu beli', 'Isi paketnya cuma ini', 'Cek fisik sebelum checkout'],
    bukaDengan: 'Tangan membuka kardus, produk muncul dari dalam.',
    hatiHati: 'Untuk kasur/sofa, tunjukkan ketebalan dengan tangan menekan — bukan sekadar diputar.',
  },
]

/** template shot untuk tiap pilar, dipakai sebagai titik awal brief */
export const shotTemplate: Record<PilarKonten, Shot> = {
  'demo-pakai': {
    no: 1,
    durasi: 8,
    aksi: 'the presenter lifts the product, uses it once with a clear hand action, then sets it down and looks at it',
    kamera: 'medium close-up, slow push-in, eye level, handheld stability',
    tetap: 'product shape, colour and label stay identical; presenter face unchanged; hands anatomically correct',
  },
  'before-after': {
    no: 1,
    durasi: 8,
    aksi: 'camera pulls back slowly revealing the room transformed, presenter steps into frame and gestures at the product',
    kamera: 'wide shot, slow dolly out, locked horizon',
    tetap: 'room layout and window position identical; product stays in the same spot',
  },
  keberatan: {
    no: 1,
    durasi: 8,
    aksi: 'the presenter holds a measuring tape against the product, taps the surface twice, then turns to camera',
    kamera: 'medium shot, static tripod, slight handheld sway',
    tetap: 'product dimensions readable; tape measure stays straight; no morphing of edges',
  },
  harga: {
    no: 1,
    durasi: 8,
    aksi: "the presenter's hand covers the price tag, then reveals it while the other hand lifts the product",
    kamera: 'close-up, slow tilt up from product to face',
    tetap: 'product label legible; fingers do not merge; price tag stays in frame',
  },
  unboxing: {
    no: 1,
    durasi: 8,
    aksi: 'hands open a cardboard box and lift the product out, turning it once to show the side profile',
    kamera: 'top-down 45 degrees, static camera, focus rack from box to product',
    tetap: 'product proportions exact; box does not change shape; no extra items appear',
  },
}

/**
 * Merangkai brief dari produk + pilar. Ini yang membuat prompt "akurat":
 * identitas produk dipakai sebagai pengunci, bukan dideskripsikan ulang
 * dengan kata sifat.
 */
export function buatBrief(opsi: {
  namaProduk: string
  identitas: string
  pilar: PilarKonten
  referensi?: SlotReferensi['kunci'][]
  cahaya?: string
  gaya?: string
  audio?: string
}): BriefVideo {
  return {
    produk: opsi.namaProduk,
    referensi: opsi.referensi ?? ['produk-depan', 'produk-sisi', 'model'],
    identitasProduk: opsi.identitas,
    shots: [shotTemplate[opsi.pilar]],
    cahaya: opsi.cahaya ?? 'warm late-afternoon window light from camera left, soft shadows, neutral wall behind',
    gaya: opsi.gaya ?? 'realistic UGC, Indonesian home, candid not staged',
    audio: opsi.audio ?? 'fabric rustle, soft room echo, distant street noise',
    larangan: [
      'text overlays',
      'invented brand logos',
      'extra fingers or duplicated hands',
      'product shape change',
      'camera shake or abrupt cuts',
    ],
  }
}
