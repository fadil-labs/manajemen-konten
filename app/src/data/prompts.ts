import { promptTambahan } from './promptsTambahan'
import { promptRiset, skuRisetBaru } from './promptsRiset'

export type Durasi = 10 | 15

export interface Segmen {
  waktu: string
  visual: string
  display: string
  vo: string
}

export interface PromptVideo {
  id: string
  sku: string
  produk: string
  durasi: Durasi
  pilar: 'Perbandingan' | 'Peringatan' | 'Demo' | 'Problem-Solusi' | 'Harga'
  hook: string
  tujuan: string
  segmen: Segmen[]
  /** untuk ditempel ke generator video AI (Veo/Sora/Kling/Runway) */
  promptAI: string
  cta: string
}

const promptInti: PromptVideo[] = [
  // ================= XIAOMI TV A PRO 55 =================
  {
    id: 'p01',
    sku: 'TV-XM-55',
    produk: 'Xiaomi TV A Pro 55 2026',
    durasi: 10,
    pilar: 'Perbandingan',
    hook: 'Masih nonton TV 32 inci di kamar 3×3?',
    tujuan: 'Menaikkan nilai order — mendorong viewer naik dari 32" ke 55"',
    segmen: [
      { waktu: '0.0–2.0', visual: 'Close-up wajah memicingkan mata menonton TV kecil, ruangan gelap, sinar TV menerpa wajah. Kamera handheld, getaran halus.', display: 'TV 32" di kamar 3×3', vo: 'Masih nonton TV 32 inci di kamar tiga kali tiga?' },
      { waktu: '2.0–4.5', visual: 'Cut cepat: tangan memindahkan TV lama ke samping, lalu TV 55 inci dihidupkan — layar menyala, ruangan langsung terang. Warna 4K membanjir.', display: '55" · Layar 4K', vo: 'Ganti ke 55 inci. Layar empat K, dan ruangan langsung kelihatan lebih luas.' },
      { waktu: '4.5–7.5', visual: 'Tracking shot lambat menyusuri tepi layar sangat tipis, lalu detail gambar (dedaunan, air) untuk menunjukkan ketajaman.', display: 'Bingkai super tipis', vo: 'Bingkainya tipis, gambarnya tajam, dan tidak makan tempat.' },
      { waktu: '7.5–10.0', visual: 'Wajah tersenyum menikmati, lalu cut ke tangan menunjuk keranjang kuning di bawah layar.', display: 'Cek harga di keranjang 🟡', vo: 'Harganya masih masuk akal. Cek di keranjang kuning sekarang.' },
    ],
    promptAI: 'Vertical 9:16 cinematic product video, 10 seconds, Indonesian home setting. Scene 1 (0-2s): handheld close-up of a young person squinting at a small 32-inch TV in a dim 3x3m bedroom, cool blue TV light on face, slight camera shake, shallow depth of field. Scene 2 (2-4.5s): fast cut, hands slide the small TV away and a 55-inch TV powers on, screen floods the room with warm bright 4K imagery of nature, room instantly looks larger. Scene 3 (4.5-7.5s): slow tracking shot along the ultra-thin bezel, then macro detail of sharp leaves and water droplets on screen. Scene 4 (7.5-10s): person smiling relaxed on sofa, then cut to finger pointing at yellow shopping cart icon. Style: warm natural daylight, modern minimalist Indonesian apartment, 35mm lens, shallow DOF, subtle film grain, no text overlays, no logos.',
    cta: 'Cek harga di keranjang kuning',
  },
  {
    id: 'p02',
    sku: 'TV-XM-55',
    produk: 'Xiaomi TV A Pro 55 2026',
    durasi: 15,
    pilar: 'Perbandingan',
    hook: 'Jangan beli TV 55 inci sebelum lihat ini',
    tujuan: 'Membangun kepercayaan pada tiket Rp 5,2 jt — konten pembanding, bukan promosi',
    segmen: [
      { waktu: '0–3', visual: 'Tangan mengangkat kardus TV besar ke tengah ruangan, kamera mundur perlahan memperlihatkan skala besarnya di kamar.', display: 'JANGAN BELI DULU', vo: 'Jangan beli TV 55 inci sebelum lihat tiga hal ini.' },
      { waktu: '3–7', visual: 'Split screen: kiri TV 32" (gambar biasa), kanan TV 55" 4K (gambar tajam). Zoom bergantian ke detail dedaunan.', display: '32" vs 55" · Beda 4K', vo: 'Pertama, ukuran. Jarak tonton ideal TV 55 inci itu dua meter. Kedua, panel empat K — bedanya kelihatan di detail, bukan di iklan.' },
      { waktu: '7–11', visual: 'Tracking lambat sepanjang sisi belakang: port HDMI, USB, dan kabel rapi. Tangan memasukkan kabel dengan mudah.', display: '3× HDMI · USB · USB', vo: 'Ketiga, port-nya lengkap. Tiga HDMI, jadi konsol, laptop, dan TV box bisa nyambung semua.' },
      { waktu: '11–15', visual: 'Keluarga duduk menonton, lampu ruangan hangat. Cut terakhir ke tangan memegang remote menunjuk keranjang.', display: 'Cek spesifikasi lengkap di keranjang', vo: 'Kalau kamar kamu tiga kali empat, ukuran ini paling pas. Spesifikasi lengkapnya ada di keranjang kuning.' },
    ],
    promptAI: 'Vertical 9:16 cinematic comparison video, 15 seconds, Indonesian modern apartment. Scene 1 (0-3s): hands lifting a large TV box into the middle of a room, camera slowly pulls back revealing the scale against a 3x3m room, warm afternoon light. Scene 2 (3-7s): split-screen left side small 32-inch TV with ordinary picture, right side 55-inch TV with vivid sharp 4K nature imagery, alternating zoom into leaf details and water droplets. Scene 3 (7-11s): slow tracking shot along the back panel showing 3 HDMI plus USB ports, hands plugging a cable in smoothly, tidy cable management. Scene 4 (11-15s): family watching together on sofa, warm cozy lamp light, then cut to hand holding remote pointing at a yellow shopping cart icon. Style: realistic, warm natural lighting, 35mm lens, shallow depth of field, subtle grain, no on-screen text, no brand logos.',
    cta: 'Lihat spesifikasi di keranjang',
  },

  // ================= PALOMA SMART LOCK =================
  {
    id: 'p03',
    sku: 'PALOMA-DLP6202',
    produk: 'PALOMA Smart Lock DLP 6202',
    durasi: 10,
    pilar: 'Peringatan',
    hook: 'Pintu rumah kamu masih pakai kunci biasa?',
    tujuan: 'Konten demo teknologi — konversi tinggi untuk demo visual cepat',
    segmen: [
      { waktu: '0.0–2.5', visual: 'Close-up kunci konvensional digoyang dari dalam, suara berderit. Cahaya malam, sedikit tegang.', display: 'Masih kunci manual?', vo: 'Pintu rumah masih pakai kunci biasa?' },
      { waktu: '2.5–5.5', visual: 'Cut konflik: wajah pemilik panik merogoh tas mencari kunci, barang berjatuhan. Kamera handheld cepat.', display: 'Kalau kunci hilang?', vo: 'Kalau kuncinya hilang, kamu menginap di luar?' },
      { waktu: '5.5–8.5', visual: 'Dry cut: tangan mendekat ke kunci pintu baru — sensor menyala hijau, pintu terbuka tanpa menyentuh. Lalu telapak tangan membuka.', display: 'Wajah + telapak tangan', vo: 'Smart lock ini buka pakai wajah atau telapak tangan. Tanpa kunci, tanpa ribet.' },
      { waktu: '8.5–10.0', visual: 'Angle miring memperlihatkan bodi logam hitam mengkilap, lalu cut ke keranjang kuning.', display: 'Cek harga di keranjang 🟡', vo: 'Cek harganya di keranjang kuning.' },
    ],
    promptAI: 'Vertical 9:16 short-form hook video, 10 seconds, Indonesian house exterior at night. Scene 1 (0-2.5s): macro close-up of an old brass key jiggling in a door lock from inside, subtle rattling motion, dim moody night light, shallow depth of field. Scene 2 (2.5-5.5s): handheld fast cut of a worried homeowner rummaging through a bag for keys, items spilling, hurried camera movement, cool light. Scene 3 (5.5-8.5s): hard cut to a sleek black smart lock on a door, hand approaches, sensor ring glows green, door unlocks with a smooth mechanic click, then palm placed on reader opening door. Scene 4 (8.5-10s): 45-degree product shot of glossy black metal smart lock body, then cut to finger tapping a yellow shopping cart icon. Style: cinematic, dramatic night lighting turning warm, high contrast, 50mm lens, no on-screen text, no logos.',
    cta: 'Cek harga di keranjang',
  },
  {
    id: 'p04',
    sku: 'PALOMA-DLP6202',
    produk: 'PALOMA Smart Lock DLP 6202',
    durasi: 15,
    pilar: 'Demo',
    hook: 'Tiga cara buka pintu tanpa kunci',
    tujuan: 'Demonstrasi fungsi lengkap — mengurangi keraguan sebelum beli',
    segmen: [
      { waktu: '0–3', visual: 'Kamera di depan pintu rumah, tangan kosong diangkat ke kamera. Cahaya pagi.', display: 'Tanpa kunci. Tiga cara.', vo: 'Tiga cara buka pintu ini tanpa kunci sama sekali.' },
      { waktu: '3–7', visual: 'Demo wajah: kamera menghadap sensor 3D, garis pemindai bergerak, kunci terbuka. Display kecil muncul di panel.', display: '3D Face ID', vo: 'Pertama, wajah. Sensor tiga dimensinya memindai, pintu langsung terbuka.' },
      { waktu: '7–10', visual: 'Demo telapak tangan diletakkan di panel, sensor hijau, pintu terbuka. Lalu jari menempel, layar menyala.', display: 'Palmprint + Fingerprint', vo: 'Kedua, telapak tangan. Ketiga, sidik jari — untuk anggota keluarga.' },
      { waktu: '10–13', visual: 'Cut ke layar kamera kecil di dalam panel menampilkan gambar depan pintu; tangan membuka aplikasi di HP, pintu terbuka dari jauh.', display: 'Kamera + buka dari HP', vo: 'Ada kameranya juga. Jadi kamu bisa lihat siapa di depan pintu, dari mana saja.' },
      { waktu: '13–15', visual: 'Angle produk akhir berputar pelan, pantulan logam. Cut ke keranjang.', display: 'Cek di keranjang 🟡', vo: 'Detailnya di keranjang kuning.' },
    ],
    promptAI: 'Vertical 9:16 detailed product demo video, 15 seconds, Indonesian modern house entryway, soft morning light. Scene 1 (0-3s): camera facing front door with a bare hand raised toward the lens. Scene 2 (3-7s): close-up of a person face leaning toward a 3D face-scan sensor on the lock, thin scanning line sweeping, green unlock light, door opens. Scene 3 (7-10s): palm pressed flat on panel with green sensor glow, door opens, then a fingertip on fingerprint reader with small display lighting up. Scene 4 (10-13s): cut to small camera screen on the lock panel showing the view outside the door, then hand using a smartphone app opening the door remotely. Scene 5 (13-15s): slow rotating product hero shot of glossy black smart lock, metal reflections, then cut to yellow shopping cart icon. Style: clean realistic demo, soft daylight, 50mm lens, crisp macro detail, no text overlays, no logos.',
    cta: 'Lihat detail di keranjang',
  },

  // ================= AVENCO SPRING BED =================
  {
    id: 'p05',
    sku: 'KSR-AVENCO-160',
    produk: 'Avenco Spring Bed Bonnell 160x200',
    durasi: 10,
    pilar: 'Problem-Solusi',
    hook: 'Bangun tidur badan pegal padahal tidur 8 jam',
    tujuan: 'Menyasar keluhan nyata — kasur lama sebagai penyebab',
    segmen: [
      { waktu: '0.0–2.5', visual: 'Pagi: orang duduk di tepi kasur memijat punggung, wajah meringis, sinar matahari masuk.', display: 'Tidur 8 jam, tetap pegal?', vo: 'Tidur delapan jam, tapi bangun masih pegal?' },
      { waktu: '2.5–5.0', visual: 'Cut close-up: tangan menekan kasur lama — terasa keras, tidak kembali bentuk. Debu terlihat di cahaya.', display: 'Bukan kurang tidur', vo: 'Masalahnya bukan kurang tidur. Kasurnya.' },
      { waktu: '5.0–8.0', visual: 'Tangan menekan kasur baru — empuk, kembali ke bentuk sempurna. Lalu badan berbaring, tubuh tenggelam pas.', display: 'Bonnell spring · 160×200', vo: 'Ini pakai spring bonnell, empuk tapi tetap menyangga. Ukuran seratus enam puluh, cukup berdua.' },
      { waktu: '8.0–10.0', visual: 'Kamera perlahan mundur dari kasur rapi dengan seprai bersih, lalu cut ke keranjang.', display: 'Cek di keranjang 🟡', vo: 'Cek ukuran dan harganya di keranjang kuning.' },
    ],
    promptAI: 'Vertical 9:16 relatable problem-solution video, 10 seconds, Indonesian bedroom, warm morning sunlight through window. Scene 1 (0-2.5s): a person sitting on the edge of a bed in the morning, hand massaging lower back, wincing slightly, soft golden light. Scene 2 (2.5-5s): close-up hands pressing down on an old mattress, surface feels hard and does not bounce back, dust particles visible in a beam of light. Scene 3 (5-8s): hands pressing a new mattress that springs back softly, then a body lying down and sinking in comfortably, relaxed expression. Scene 4 (8-10s): slow camera pull-back revealing a neatly made bed with clean white sheets, then cut to a finger pointing at a yellow shopping cart icon. Style: cozy realistic home, warm morning light, 35mm lens, shallow depth of field, subtle grain, no on-screen text, no logos.',
    cta: 'Cek ukuran di keranjang',
  },
  {
    id: 'p06',
    sku: 'KSR-AVENCO-160',
    produk: 'Avenco Spring Bed Bonnell 160x200',
    durasi: 15,
    pilar: 'Perbandingan',
    hook: 'Kasur mahal belum tentu cocok',
    tujuan: 'Edukasi pemilihan kasur — membangun otoritas, bukan sekadar jualan',
    segmen: [
      { waktu: '0–3', visual: 'Orang berdiri di depan kasur, menepuk kasur sekali. Kamera stabil, cahaya ruangan terang.', display: 'Kasur mahal ≠ cocok', vo: 'Kasur mahal belum tentu cocok buat kamu. Ini bedanya.' },
      { waktu: '3–7', visual: 'Tangan menekan dua jenis kasur bergantian: satu keras (buso), satu empuk dengan spring. Grafik sederhana muncul: "keras vs penyangga".', display: 'Busa padat vs Bonnell spring', vo: 'Kasur busa padat itu keras dan panas. Spring bonnell menyangga per titik, jadi badan nggak tenggelam.' },
      { waktu: '7–11', visual: 'Gerakan orang berguling dari sisi ke sisi — kasur tidak bergoyang berlebihan, cangkir di meja tidak tumpah.', display: 'Nggak goyang saat bergerak', vo: 'Kalau pasanganmu sering berguling, kasur ini nggak ikut goyang.' },
      { waktu: '11–15', visual: 'Zoom detail jahitan dan kain, label ukuran 160×200, lalu kamera mundur ke keseluruhan kamar rapi.', display: '160×200 · garansi', vo: 'Ukuran seratus enam puluh kali dua ratus, pas untuk kamar utama. Detailnya di keranjang kuning.' },
    ],
    promptAI: 'Vertical 9:16 educational comparison video, 15 seconds, bright Indonesian master bedroom. Scene 1 (0-3s): person standing beside a bed, patting the mattress once, static camera, soft even daylight. Scene 2 (3-7s): hands pressing two different mattresses alternately, one firm foam one bouncy spring; close macro detail of spring surface compressing and rebounding. Scene 3 (7-11s): person rolling side to side on the mattress, a glass of water on a nightstand stays perfectly still, no spill. Scene 4 (11-15s): macro detail of stitching and fabric, a size label reading 160x200, then slow pull-back revealing a tidy bright bedroom, then cut to yellow shopping cart icon. Style: clean bright realistic, soft window light, 35mm lens, shallow depth of field, no on-screen text, no logos.',
    cta: 'Lihat detail di keranjang',
  },

  // ================= LEMARI PANDORA =================
  {
    id: 'p07',
    sku: 'LEMARI-PANDORA-120',
    produk: 'Lemari Pakaian Besi Pandora 2 Pintu 120cm',
    durasi: 10,
    pilar: 'Harga',
    hook: 'Lemari kayu 3 juta vs lemari besi ini',
    tujuan: 'Membandingkan nilai — mendorong keputusan pada tiket Rp 3,1 jt',
    segmen: [
      { waktu: '0.0–2.5', visual: 'Dua lemari berdampingan di kamar: satu kayu tua berjamur di sudut, satu baru kilap. Kamera bergerak perlahan ke kanan.', display: 'Lemari kayu 3 juta?', vo: 'Lemari kayu tiga juta, atau lemari besi ini?' },
      { waktu: '2.5–5.5', visual: 'Close-up: tangan mengetuk pintu logam — bunyi padat. Lalu jari menyapu permukaan, tidak ada serbuk kayu.', display: 'Anti rayap · anti api', vo: 'Anti rayap, anti api, dan nggak ada serbuk kayu di lantai.' },
      { waktu: '5.5–8.0', visual: 'Pintu geser dibuka halus satu gerakan; isi lemari rapi: baju tersusun, ada brangkas kecil di sisi dalam.', display: 'Pintu geser · ada brangkas', vo: 'Pintu geser, jadi hemat tempat. Ada brangkasnya juga di dalam.' },
      { waktu: '8.0–10.0', visual: 'Kamera mundur memperlihatkan lemari penuh di kamar rapi, lalu cut ke keranjang.', display: 'Cek di keranjang 🟡', vo: 'Cek ukurannya di keranjang kuning.' },
    ],
    promptAI: 'Vertical 9:16 value-comparison video, 10 seconds, Indonesian bedroom. Scene 1 (0-2.5s): two wardrobes side by side, one old moldy wooden wardrobe in a dim corner and one new glossy metal wardrobe, slow camera dolly right, contrast lighting. Scene 2 (2.5-5.5s): close-up hand knocking on the metal door producing a solid thud, then a finger swiping the smooth surface showing no wood dust. Scene 3 (5.5-8s): sliding door glides open in one smooth motion revealing neatly folded clothes and a small safe box inside. Scene 4 (8-10s): camera pulls back showing the full wardrobe in a tidy room, then cut to a finger tapping a yellow shopping cart icon. Style: realistic interior, clean modern lighting, 35mm lens, shallow depth of field, no on-screen text, no logos.',
    cta: 'Cek ukuran di keranjang',
  },

  // ================= STAND MIXER ECOHOME =================
  {
    id: 'p08',
    sku: 'MIXER-ECOHOME-ESM999',
    produk: 'Stand Mixer Ecohome Platinum ESM999',
    durasi: 10,
    pilar: 'Demo',
    hook: 'Adonan kue 5 menit, tangan nggak pegal',
    tujuan: 'Demo hasil akhir yang memuaskan — kategori dapur paling mudah menahan tontonan',
    segmen: [
      { waktu: '0.0–2.5', visual: 'Close-up tangan mengaduk adonan dengan spatula, lengannya lelah, adonan belum rata. Cahaya dapur hangat.', display: 'Aduk manual 20 menit', vo: 'Aduk manual dua puluh menit, tangan pegal, adonan belum rata.' },
      { waktu: '2.5–5.5', visual: 'Cut: mixer stainless dipasang, tombol diputar, alat berputar — adonan berputar cepat dan halus. Suara motor halus.', display: 'Stainless bowl · heavy duty', vo: 'Pakai stand mixer ini, lima menit, adonan langsung halus.' },
      { waktu: '5.5–8.0', visual: 'Kepala mixer diangkat, adonan jatuh perlahan membentuk pita. Lalu tangan menyentuh adonan — kenyal.', display: 'Hasil: elastis & rata', vo: 'Hasilnya elastis dan rata — kayak punya toko kue.' },
      { waktu: '8.0–10.0', visual: 'Kue sudah jadi di meja, dipotong, uap keluar. Cut ke keranjang.', display: 'Cek di keranjang 🟡', vo: 'Mixer-nya ada di keranjang kuning.' },
    ],
    promptAI: 'Vertical 9:16 satisfying kitchen demo video, 10 seconds, warm Indonesian kitchen. Scene 1 (0-2.5s): close-up of a hand mixing thick dough with a spatula, tired arm movement, dough still lumpy, warm tungsten kitchen light. Scene 2 (2.5-5.5s): cut to a stainless steel stand mixer, hand turns the dial, the attachment spins and dough whirls smoothly into a silky mass, soft motor hum implied by motion. Scene 3 (5.5-8s): mixer head lifts, dough falls in a slow glossy ribbon, hand touches the dough showing elasticity, macro texture detail. Scene 4 (8-10s): finished cake on a wooden table being sliced, faint steam rising, then cut to a yellow shopping cart icon. Style: appetizing food cinematography, warm light, macro detail, 50mm lens, shallow depth of field, no on-screen text, no logos.',
    cta: 'Cek di keranjang',
  },

  // ================= BODIMAX TREADMILL =================
  {
    id: 'p09',
    sku: 'OLR-BODIMAX-TM',
    produk: 'Bodimax Running Machine Treadmill',
    durasi: 10,
    pilar: 'Problem-Solusi',
    hook: 'Niat olahraga tapi hujan tiap sore',
    tujuan: 'Menghapus hambatan "malas keluar rumah" pada tiket Rp 3,8 jt',
    segmen: [
      { waktu: '0.0–3.0', visual: 'Jendela: hujan deras, orang berdiri memakai sepatu lari, melihat keluar dengan wajah kecewa. Cahaya kelabu.', display: 'Hujan. Niat lari batal.', vo: 'Niat lari, tapi hujan tiap sore.' },
      { waktu: '3.0–6.0', visual: 'Cut: treadmill dilipat dari sudut ruangan, dibuka satu gerakan, dikunci. Kaki naik, mulai berjalan.', display: 'Lipat · simpan di sudut', vo: 'Treadmill ini bisa dilipat, disimpan di sudut kamar, buka dalam lima detik.' },
      { waktu: '6.0–8.5', visual: 'Tracking dari samping: kaki berlari stabil, layar menampilkan kecepatan, keringat menetes, napas teratur.', display: 'Motor kuat · layar digital', vo: 'Motornya kuat, layarnya nampilin kecepatan dan kalori.' },
      { waktu: '8.5–10.0', visual: 'Orang mengelap wajah, tersenyum puas, lalu cut ke keranjang.', display: 'Cek di keranjang 🟡', vo: 'Cek spesifikasinya di keranjang kuning.' },
    ],
    promptAI: 'Vertical 9:16 motivational problem-solution video, 10 seconds, Indonesian apartment. Scene 1 (0-3s): window with heavy rain outside, a person in running shoes standing by it looking disappointed, grey cool light, shallow depth of field. Scene 2 (3-6s): cut indoors, a treadmill folded in the corner unfolds in one motion and locks into place, feet step on the belt and start walking, warm indoor light replacing grey. Scene 3 (6-8.5s): side tracking shot of legs running steadily, close-up of a digital display showing speed, sweat droplets, rhythmic breathing motion. Scene 4 (8.5-10s): person wipes face with a towel, satisfied smile, then cut to a yellow shopping cart icon. Style: cinematic realistic, contrast of grey rainy exterior and warm interior, 35mm lens, motion blur on running legs, no on-screen text, no logos.',
    cta: 'Cek spesifikasi di keranjang',
  },

  // ================= 15s: Ecohome =================
  {
    id: 'p10',
    sku: 'MIXER-ECOHOME-ESM999',
    produk: 'Stand Mixer Ecohome Platinum ESM999',
    durasi: 15,
    pilar: 'Perbandingan',
    hook: 'Mixer murah vs mixer stainless',
    tujuan: 'Pendidikan produk + alasan upgrade — komisi 12% dengan tiket Rp 1,35 jt',
    segmen: [
      { waktu: '0–3', visual: 'Dua mixer di atas meja dapur: satu plastik kecil butut, satu stainless besar. Kamera menyorot bergantian.', display: 'Mixer Rp 200rb vs Rp 1,3jt', vo: 'Mixer dua ratus ribu atau satu koma tiga juta. Bedanya apa?' },
      { waktu: '3–7', visual: 'Mixer murah dijalankan: bergetar hebat, badan bergoyang, suara kasar. Adonan berhamburan sedikit.', display: 'Getar · kepanasan', vo: 'Yang murah bergetar, cepat panas, dan motornya berhenti di tengah jalan.' },
      { waktu: '7–11', visual: 'Mixer stainless dijalankan dengan adonan berat (roti): tenang, stabil, adonan halus. Close-up mangkuk stainless mengilap.', display: 'Heavy duty · overheat protection', vo: 'Yang ini punya pelindung panas, mangkuk stainless, dan tetap tenang walau adonan berat.' },
      { waktu: '11–15', visual: 'Perbandingan hasil: adonan kiri bergerindil, kanan halus. Lalu cut ke keranjang.', display: 'Hasil beda jauh', vo: 'Hasilnya beda jauh. Kalau kamu serius bikin kue, pilih yang ini. Link di keranjang kuning.' },
    ],
    promptAI: 'Vertical 9:16 side-by-side upgrade comparison, 15 seconds, modern Indonesian kitchen, bright natural light. Scene 1 (0-3s): two stand mixers on a counter, a small worn plastic one and a large stainless one, camera pans between them. Scene 2 (3-7s): the cheap mixer runs and shakes violently, body wobbling, rough motion, bits of dough splattering slightly. Scene 3 (7-11s): the stainless mixer runs with heavy bread dough, calm and stable, dough smooth and glossy, macro close-up of reflective stainless bowl. Scene 4 (11-15s): comparison of results, lumpy dough on the left and silky smooth dough on the right, then cut to a yellow shopping cart icon. Style: realistic clean kitchen, bright daylight, contrast between shaky and stable motion, 50mm lens, macro detail, no on-screen text, no logos.',
    cta: 'Link di keranjang kuning',
  },
]

/** peta: SKU produk -> id kandidat (karena UI memakai id kandidat) */
export const skuKeId: Record<string, string> = {
  'TV-XM-55': 'k01',
  'LEMARI-PANDORA-120': 'k02',
  'OLR-BODIMAX-TM': 'k03',
  'KSR-AVENCO-160': 'k04',
  'PALOMA-DLP6202': 'k05',
  'MIXER-ECOHOME-ESM999': 'k06',
  'KSR-MOSSWOOD-S1': 'k07',
  'KOMPOR-ADV-GD8802': 'k08',
  'MEJA-GTG-120': 'k09',
  'TV-XM-43': 'k10',
  'KURSI-VELOMAX': 'k11',
  'SINK-FOGFIT': 'k12',
  'BLENDER-OKAYAMA': 'k13',
  'TV-SS-32IB501': 'k14',
  'SOSEKI-SOY-10': 'k15',
  'KSR-INOAC-D23': 'k16',
  'TV-CC-32': 'k17',
  ...skuRisetBaru,
}

/** seluruh prompt: 10 inti + 11 tambahan + 12 dari riset pasar = 33 */
export const promptVideo: PromptVideo[] = [...promptInti, ...promptTambahan, ...promptRiset]

/** cari prompt berdasarkan id kandidat ATAU sku produk */
export function promptUntuk(kunci: string): PromptVideo[] {
  const id = skuKeId[kunci] ?? kunci
  return promptVideo.filter((p) => p.sku === id || (skuKeId[p.sku] ?? p.sku) === id)
}

/** jumlah kandidat yang sudah punya prompt — dipakai untuk badge di UI */
export const jumlahProdukBerprompt = new Set(Object.values(skuKeId)).size
