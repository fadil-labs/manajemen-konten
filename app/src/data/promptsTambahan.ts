import type { PromptVideo } from './prompts'

/**
 * Prompt tambahan untuk 11 kandidat yang belum punya naskah (k07–k17).
 * Setiap entri tetap memuat 5 komponen wajib:
 *   1) durasi  2) visual hook  3) petunjuk visual  4) display text  5) VO
 * Produk diurutkan berdasarkan skor kandidat, bukan abjad.
 */
export const promptTambahan: PromptVideo[] = [
  // ---------------------------------------------------------------- k07 Mosswood
  {
    id: 'p11',
    sku: 'KSR-MOSSWOOD-S1',
    produk: 'Mosswood Spring Bed S1 120x200',
    durasi: 10,
    pilar: 'Peringatan',
    hook: 'Jangan beli kasur sebelum tidur 10 detik di atasnya',
    tujuan: 'Menggoyang kebiasaan beli kasur online tanpa coba — mendorong viewer minta panduan ukuran',
    segmen: [
      { waktu: '0.0–2.5', visual: 'ORANG BERDIRI di samping kasur kosong, lalu MENJATUHKAN diri dengan sengaja — kasur memantul sekali, sprei ikut bergeser. Kamera handheld rendah.', display: 'Coba dulu, jangan langsung beli', vo: 'Jangan beli kasur sebelum kamu coba jatuhin badan kayak gini.' },
      { waktu: '2.5–5.0', visual: 'Tekan permukaan kasur dengan dua tangan sampai tenggelam, lalu lepaskan — permukaan kembali dalam 1 detik. Makro tekstur busa berpori.', display: 'Busa bonnell · balik bentuk <1 dtk', vo: 'Busa bonnell-nya balik ke bentuk dalam satu detik. Artinya nggak bikin pegal.' },
      { waktu: '5.0–7.5', visual: 'Cut ke dua orang duduk di tepi kasur, satu bergerak aktif — sisi lain nyaris tidak berguncang. Kamera statis, sudut samping.', display: 'Nggak goyang kalau pasangan gerak', vo: 'Kalau pasangan kamu aktif di malam hari, sisi sini nggak ikut goyang.' },
      { waktu: '7.5–10.0', visual: 'Ukuran meteran ditarik selebar kasur, angka 120×200 terlihat, lalu cut ke keranjang kuning.', display: '120×200 · cocok kamar 3×3', vo: 'Ukuran seratus dua puluh kali dua ratus, muat di kamar tiga kali tiga. Cek keranjang.' },
    ],
    promptAI: 'Vertical 9:16 product demo, 10 seconds, Indonesian bedroom, warm morning light. Scene 1 (0-2.5s): low handheld angle, a person deliberately flops onto an empty mattress, mattress bounces once, bedsheet shifts slightly, dust motes in sunlight. Scene 2 (2.5-5s): two hands press deep into the mattress surface and release, surface rebounds instantly, macro shot of porous foam texture. Scene 3 (5-7.5s): static side angle, two people sit on the mattress edge, one shifts actively while the other side stays still. Scene 4 (7.5-10s): hands pull a measuring tape across the mattress, then cut to a yellow shopping cart icon. Style: realistic, warm natural light, 35mm lens, shallow depth of field, no text, no logos.',
    cta: 'Cek ukuran di keranjang kuning',
  },

  // ---------------------------------------------------------------- k08 Kompor ADVANCE
  {
    id: 'p12',
    sku: 'KOMPOR-ADV-GD8802',
    produk: 'Kompor Tanam ADVANCE GD-8802A 9.0KW',
    durasi: 15,
    pilar: 'Perbandingan',
    hook: 'Kompor tanam 9 kW vs kompor biasa: bedanya 4 menit',
    tujuan: 'Membuktikan keunggulan daya dengan uji didih nyata — alasan teknis untuk tiket Rp 1,58 jt',
    segmen: [
      { waktu: '0–3', visual: 'Dua panci identik berisi air di atas dua kompor bersebelahan: kompor tanam ADVANCE dan kompor dua tungku biasa. Nyala bersamaan, api biru merata di kiri, api tidak rata di kanan.', display: 'Air 2 liter · nyala bersamaan', vo: 'Dua panci air dua liter. Kita nyalakan dua kompor ini di detik yang sama.' },
      { waktu: '3–7', visual: 'Time-lapse ringan: gelembung mulai muncul di panci kiri lebih dulu. Close-up api biru rata, tanpa lidah api kuning.', display: 'Api biru rata · pembakaran sempurna', vo: 'Air di kompor tanam mulai bergelembung duluan. Apinya biru rata, tandanya pembakaran sempurna.' },
      { waktu: '7–11', visual: 'Panci kanan akhirnya mendidih, stoper di layar menunjukkan selisih. Lalu cut ke uap besar mengepul dari panci kiri.', display: 'Selisih ±4 menit', vo: 'Yang kanan baru mendidih empat menit kemudian. Empat menit, setiap kali kamu masak.' },
      { waktu: '11–15', visual: 'Tangan mengelap permukaan kaca kompor tanam dengan satu kali usap — bersih. Lalu cut ke empat tungku: dua sudah menyala, dua masih menyala. Tutup dengan keranjang.', display: '4 tungku · permukaan kaca', vo: 'Empat tungku, permukaan kaca tinggal usap. Kalau masak tiap hari, empat menit ini menumpuk. Cek keranjang.' },
    ],
    promptAI: 'Vertical 9:16 comparison test video, 15 seconds, modern Indonesian kitchen, bright daylight. Scene 1 (0-3s): overhead two identical pots of water, one on a sleek built-in glass gas hob and one on a cheap twin-burner stove, both ignited simultaneously, even blue flame on the left, uneven orange flame on the right. Scene 2 (3-7s): gentle time-lapse, bubbles rise sooner on the left, macro close-up of perfectly even blue flame. Scene 3 (7-11s): the right pot finally boils, a stopwatch overlay effect implied by cut timing, then steam billows from the left pot. Scene 4 (11-15s): a hand wipes the glossy glass surface clean in one stroke, wide shot of the four-burner hob with two flames on, then cut to a yellow shopping cart icon. Style: realistic, clean, high contrast between even and uneven flame, 50mm lens, no text, no logos.',
    cta: 'Lihat 4 tungkunya di keranjang',
  },

  // ---------------------------------------------------------------- k09 GTGaming meja
  {
    id: 'p13',
    sku: 'MEJA-GTG-120',
    produk: 'GTGaming Meja Komputer 120cm',
    durasi: 10,
    pilar: 'Problem-Solusi',
    hook: 'Meja lipat kamu goyang tiap kali mouse digerakkan?',
    tujuan: 'Menjual stabilitas — alasan emosional untuk gamer yang tidak sadar meja murah merusak aim',
    segmen: [
      { waktu: '0.0–2.5', visual: 'Close-up mouse bergerak cepat di atas meja tipis, seluruh meja ikut bergetar, gelas di pinggir bergetar. Kamera handheld mengikuti getaran.', display: 'Meja goyang = aim kacau', vo: 'Kalau meja kamu goyang tiap gerak mouse, aim kamu yang bayar.' },
      { waktu: '2.5–5.5', visual: 'Cut: kaki-kaki meja GTGaming dengan rangka baja berbentuk Z dipasang, baut dikencangkan dengan tangan. Kamera rendah menyorot sambungan.', display: 'Rangka baja · bukan particle board tipis', vo: 'Ganti ke rangka baja. Bukan papan tipis yang lentur.' },
      { waktu: '5.5–8.0', visual: 'Orang menekan badan ke meja dengan dua tangan sekuat mungkin — meja tidak bergerak sedikit pun. Lalu mouse digerakkan cepat, gelas tetap diam.', display: 'Ditekan pun tidak goyang', vo: 'Saya tekan seluruh badan, nol getaran. Mouse cepat pun gelasnya diam.' },
      { waktu: '8.0–10.0', visual: 'Wide shot meja rapi: monitor, keyboard, mouse, kabel dirapikan. Lalu cut ke keranjang kuning.', display: '120 cm · muat 2 monitor', vo: 'Seratus dua puluh senti, muat dua monitor. Link di keranjang.' },
    ],
    promptAI: 'Vertical 9:16 product demo, 10 seconds, dark Indonesian gaming room with RGB ambient light. Scene 1 (0-2.5s): macro of a mouse moving fast on a thin desk, the whole desk trembles, a glass of water at the edge vibrates, handheld camera shaking. Scene 2 (2.5-5.5s): low angle of black steel Z-shaped legs being assembled, bolts tightened by hand, close-up of welded joints. Scene 3 (5.5-8s): a person leans full body weight onto the desk with both hands, the desk does not flex at all, then fast mouse movement with the glass perfectly still. Scene 4 (8-10s): wide shot of a tidy setup, two monitors on a 120cm desk, cables hidden, then cut to a yellow shopping cart icon. Style: cinematic, cool RGB rim light with warm key light, 35mm lens, shallow depth of field, no text, no logos.',
    cta: 'Ambil di keranjang kuning',
  },

  // ---------------------------------------------------------------- k10 Xiaomi 43
  {
    id: 'p14',
    sku: 'TV-XM-43',
    produk: 'Xiaomi TV A 43" FHD 2026',
    durasi: 10,
    pilar: 'Harga',
    hook: 'TV 43 inci di bawah 3 juta, tapi jangan beli yang ini kalau…',
    tujuan: 'Filter audiens + dorong pembelian tunai — produk yang sudah terbukti menghasilkan Rp 2,7 jt',
    segmen: [
      { waktu: '0.0–2.5', visual: 'Kotak TV besar dibuka di lantai ruang tamu, tangan mengeluarkan TV 43 inci. Kamera dari atas, cahaya jendela masuk.', display: '43" FHD · di bawah Rp 3 jt', vo: 'TV empat puluh tiga inci di bawah tiga juta. Tapi dengar dulu.' },
      { waktu: '2.5–5.0', visual: 'TV dinyalakan: antarmuka Google TV muncul, remote diarahkan, kursor bergerak cepat. Close-up layar menampilkan aplikasi streaming.', display: 'Google TV · bukan Android bodong', vo: 'Ini Google TV asli. Bukan Android bodong yang lambat dua detik tiap klik.' },
      { waktu: '5.0–7.5', visual: 'Split screen: layar 43 inci di kamar kecil 2,5×3 — proporsinya pas, tidak mendominasi. Orang duduk menonton dari kasur.', display: 'Pas untuk kamar 2,5×3', vo: 'Kalau kamarmu dua setengah kali tiga, ukuran ini paling pas. Nggak bikin sesak.' },
      { waktu: '7.5–10.0', visual: 'Tangan menunjuk keranjang kuning, lalu cut ke wajah menonton sambil tersenyum.', display: 'Cek stok di keranjang', vo: 'Kalau kamarmu lebih besar dari itu, jangan beli yang ini — ambil yang lima puluh lima. Link di keranjang.' },
    ],
    promptAI: 'Vertical 9:16 unboxing and lifestyle, 10 seconds, Indonesian living room, soft daylight through window. Scene 1 (0-2.5s): top-down shot of a large TV box being opened on the floor, hands lifting out a 43-inch TV. Scene 2 (2.5-5s): the TV powers on showing a clean Google TV interface, a remote points at it, cursor moves instantly, macro of the screen with streaming apps. Scene 3 (5-7.5s): the 43-inch TV on a stand in a small 2.5x3m bedroom, proportions look right, a person watches from the bed. Scene 4 (7.5-10s): finger points at a yellow shopping cart icon, then a smiling face watching the screen. Style: warm natural daylight, realistic Indonesian home, 35mm lens, shallow depth of field, no text, no logos.',
    cta: 'Cek stok di keranjang',
  },

  // ---------------------------------------------------------------- k11 VeloMax
  {
    id: 'p15',
    sku: 'KURSI-VELOMAX',
    produk: 'VeloMax Kursi Gaming',
    durasi: 15,
    pilar: 'Demo',
    hook: 'Duduk 8 jam di kursi makan: ini yang terjadi ke punggungmu',
    tujuan: 'Mengubah kursi gaming dari "gaya" jadi "kesehatan" — memperbesar alasan beli',
    segmen: [
      { waktu: '0–3', visual: 'Orang bekerja di kursi makan kayu keras, terus menerus menggeser posisi duduk, memijat pinggang sendiri. Kamera statis, cahaya sore.', display: '8 jam · kursi makan', vo: 'Delapan jam kerja di kursi makan. Punggung saya yang bayar.' },
      { waktu: '3–7', visual: 'Cut ke kursi VeloMax diputar 360°, menunjukkan sandaran tinggi, bantal lumbar, dan bantal leher. Close-up jahitan dan busa.', display: 'Sandaran tinggi · lumbar + neck pillow', vo: 'Kursi ini punya sandaran setinggi bahu, bantal pinggang, dan bantal leher. Bukan cuma jok empuk.' },
      { waktu: '7–11', visual: 'Orang yang sama duduk, menyesuaikan tinggi kursi dengan tuas, lalu bersandar — bahu jatuh ke sandaran, tidak ada celah di pinggang.', display: 'Tinggi bisa disetel', vo: 'Tingginya disetel. Pas bersandar, pinggang langsung ketopang, nggak ada celah.' },
      { waktu: '11–15', visual: 'Time-lapse orang tetap di posisi sama selama jam kerja (lampu berubah dari siang ke malam), lalu berdiri tanpa memegang pinggang. Cut ke keranjang.', display: 'Selesai kerja tanpa pegal', vo: 'Selesai kerja, berdiri tanpa pegang pinggang. Bedanya bukan gaya, tapi besok pagi kamu masih bisa kerja. Cek keranjang.' },
    ],
    promptAI: 'Vertical 9:16 problem-solution, 15 seconds, Indonesian home office, warm afternoon light turning to evening. Scene 1 (0-3s): a person works at a hard wooden dining chair, constantly shifting position, rubbing their lower back, static camera. Scene 2 (3-7s): a gaming chair rotates 360 degrees showing tall backrest, lumbar cushion and neck pillow, macro of stitching and foam. Scene 3 (7-11s): the same person sits, adjusts height with a lever, leans back, shoulders drop into the backrest, no gap at the lower back. Scene 4 (11-15s): time-lapse of the person in the same posture as light shifts from day to night, then stands up without holding their back, then cut to a yellow shopping cart icon. Style: realistic, warm natural light, 35mm lens, shallow depth of field, no text, no logos.',
    cta: 'Cek warna di keranjang',
  },

  // ---------------------------------------------------------------- k12 Sink FOGFIT
  {
    id: 'p16',
    sku: 'SINK-FOGFIT',
    produk: 'Kitchen Sink FOGFIT Stainless Multi-fungsi',
    durasi: 10,
    pilar: 'Demo',
    hook: 'Cucian piring menumpuk karena bak cuci cuma satu?',
    tujuan: 'Menjual kapasitas + aksesori — memberi alasan upgrade pada bak cuci lama yang masih "baik-baik saja"',
    segmen: [
      { waktu: '0.0–2.5', visual: 'Bak cuci tunggal penuh piring kotor bertumpuk, air keruh, tangan mencoba menaruh panci tapi tidak muat. Kamera dari atas.', display: '1 bak · semua numpuk', vo: 'Kalau bak cuci kamu cuma satu, piring kotor selalu numpuk.' },
      { waktu: '2.5–5.5', visual: 'Cut ke bak cuci FOGFIT stainless besar: satu sisi untuk cuci, satu sisi untuk bilas. Tangan menaruh panci besar — masuk seluruhnya.', display: 'Dua bak · panci besar masuk', vo: 'Dua bak. Satu buat cuci, satu buat bilas. Panci paling besar pun masuk utuh.' },
      { waktu: '5.5–8.0', visual: 'Aksesori dipasang: talang sayur, tempat sabun, keran bisa diputar dan ditarik. Close-up stainless mengilap, tidak ada bercak.', display: 'Talang + keran tarik', vo: 'Talang sayur, tempat sabun, keran bisa ditarik. Semua sudah termasuk.' },
      { waktu: '8.0–10.0', visual: 'Kain mengusap permukaan stainless, mengkilap seperti baru. Lalu cut ke keranjang kuning.', display: 'Stainless anti-bercak', vo: 'Stainless-nya tinggal usap, nggak ninggalin bercak. Link di keranjang.' },
    ],
    promptAI: 'Vertical 9:16 product demo, 10 seconds, Indonesian kitchen, bright daylight. Scene 1 (0-2.5s): top-down of a single-bowl sink overflowing with dirty stacked dishes, cloudy water, a hand tries to fit a large pot and fails. Scene 2 (2.5-5.5s): cut to a large double-bowl stainless sink, one side for washing one for rinsing, a big pot fits completely inside. Scene 3 (5.5-8s): accessories click into place, a colander, a soap dispenser, a pull-out faucet rotates and extends, macro of polished stainless with no water spots. Scene 4 (8-10s): a cloth wipes the stainless surface to a mirror shine, then cut to a yellow shopping cart icon. Style: realistic, clean bright kitchen, 35mm lens, macro details, no text, no logos.',
    cta: 'Cek ukuran bak di keranjang',
  },

  // ---------------------------------------------------------------- k13 Okayama blender
  {
    id: 'p17',
    sku: 'BLENDER-OKAYAMA',
    produk: 'Okayama Blender 2.5L + 800ML',
    durasi: 10,
    pilar: 'Demo',
    hook: 'Blender Rp 200 ribu vs ini: bedanya di 3 detik pertama',
    tujuan: 'Menembus pasar blender padat dengan bukti performa, bukan klaim — komisi 12%',
    segmen: [
      { waktu: '0.0–2.5', visual: 'Dua blender di atas meja: satu kecil bening, satu Okayama besar. Es batu dan buah dimasukkan ke keduanya sekaligus. Kamera statis simetris.', display: 'Es batu + buah · uji sama', vo: 'Uji yang sama. Es batu dan buah beku, dua blender, detik yang sama.' },
      { waktu: '2.5–5.5', visual: 'Blender kecil menyala: bergetar hebat, es tersangkut, motor berbunyi kasar. Kamera sedikit goyang mengikuti getaran.', display: 'Tersangkut · motor ngos-ngosan', vo: 'Yang kecil bergetar, es-nya nyangkut, motornya ngos-ngosan.' },
      { waktu: '5.5–8.0', visual: 'Okayama menyala: es hancur rata dalam hitungan detik, hasilnya halus tanpa gumpalan. Close-up pusaran halus dan mata pisau stainless.', display: '2,5L · es hancur rata', vo: 'Yang ini, es hancur rata. Dua setengah liter sekali jalan, pisau stainless.' },
      { waktu: '8.0–10.0', visual: 'Dua gelas disandingkan: kiri bergerindil, kanan halus. Lalu cut ke keranjang kuning.', display: 'Hasil beda jauh', vo: 'Hasilnya kelihatan. Kalau kamu bikin jus tiap hari, pilih yang nggak bikin emosi. Keranjang kuning.' },
    ],
    promptAI: 'Vertical 9:16 side-by-side comparison, 10 seconds, Indonesian kitchen counter, bright neutral light. Scene 1 (0-2.5s): two blenders side by side, a small clear one and a large Okayama jug, ice cubes and frozen fruit dropped into both simultaneously, symmetrical static camera. Scene 2 (2.5-5.5s): the small blender runs, shakes violently, ice jams, motor strains, camera vibrates slightly. Scene 3 (5.5-8s): the large blender runs, ice crushed evenly within seconds, smooth vortex, macro of stainless blades. Scene 4 (8-10s): two glasses side by side, lumpy on the left, silky smooth on the right, then cut to a yellow shopping cart icon. Style: realistic, clean bright kitchen, high contrast motion, 50mm lens, macro detail, no text, no logos.',
    cta: 'Link di keranjang kuning',
  },

  // ---------------------------------------------------------------- k14 Samsung 32
  {
    id: 'p18',
    sku: 'TV-SS-32IB501',
    produk: 'Samsung 32" HD TV iB501',
    durasi: 10,
    pilar: 'Harga',
    hook: 'TV kamar Rp 2 juta yang nggak bikin kamu menyesal',
    tujuan: 'Mempertahankan produk evergreen (12rb tayangan/30 hari) dengan sudut "beli tepat", bukan "paling murah"',
    segmen: [
      { waktu: '0.0–2.5', visual: 'TV 32 inci dinyalakan di kamar tidur kecil, lampu kamar dimatikan, layar jadi satu-satunya sumber cahaya. Kamera dari kaki kasur.', display: '32" · kamar kecil', vo: 'Untuk kamar, TV sebesar ini sudah lebih dari cukup.' },
      { waktu: '2.5–5.0', visual: 'Close-up logo Samsung dan menu pengaturan, lalu tangan memilih aplikasi streaming dari remote kecil.', display: 'Smart TV · aplikasi lengkap', vo: 'Ini Smart TV, aplikasinya lengkap. Nggak perlu beli TV box tambahan.' },
      { waktu: '5.0–7.5', visual: 'Sudut samping menunjukkan tebal TV yang ramping dan dudukan kaki yang kokoh. Lalu shot orang menonton sambil berselonjor.', display: 'Ramping · dudukan kokoh', vo: 'Badan ramping, dudukannya kokoh, nggak goyang walau kena kipas.' },
      { waktu: '7.5–10.0', visual: 'Tangan menutup lampu kamar, layar menyala terang, lalu cut ke keranjang kuning.', display: 'Harga di keranjang', vo: 'Kalau kamu butuh TV kamar yang awet, bukan yang paling murah — cek keranjang.' },
    ],
    promptAI: 'Vertical 9:16 lifestyle product video, 10 seconds, small Indonesian bedroom at night. Scene 1 (0-2.5s): a 32-inch TV powers on in a small dark bedroom, the screen is the only light source, camera from the foot of the bed. Scene 2 (2.5-5s): macro of the Samsung logo and a clean smart TV settings menu, a hand picks a streaming app with a small remote. Scene 3 (5-7.5s): side profile showing the slim body and sturdy stand, then a person watching with legs stretched out. Scene 4 (7.5-10s): a hand switches off the room lamp leaving the bright screen, then cut to a yellow shopping cart icon. Style: cinematic, moody night interior with screen glow, 35mm lens, shallow depth of field, no text, no logos.',
    cta: 'Cek harga di keranjang',
  },

  // ---------------------------------------------------------------- k15 SOSEKI (koreksi)
  {
    id: 'p19',
    sku: 'SOSEKI-SOY-10',
    produk: 'SOSEKI Soy Milk Maker 1.0L',
    durasi: 15,
    pilar: 'Problem-Solusi',
    hook: 'Bikin susu kedelai sendiri ternyata bukan hemat — ini hitungannya',
    tujuan: 'Mengubah produk yang marginnya negatif jadi konten jujur: hemat waktu, bukan hemat uang',
    segmen: [
      { waktu: '0–3', visual: 'Tangan menuang susu kedelai kemasan ke gelas, lalu gelas itu diletakkan di samping mesin SOSEKI. Kamera meja, cahaya pagi.', display: 'Susu kemasan vs bikin sendiri', vo: 'Bikin susu kedelai sendiri itu sebenarnya lebih mahal. Tapi ada alasan lain.' },
      { waktu: '3–7', visual: 'Kacang kedelai dicuci dan dimasukkan ke mesin, air ditambahkan sampai batas, tombol ditekan. Close-up panel tombol.', display: 'Kedelai + air · satu tombol', vo: 'Kedelai dicuci, masuk, air sampai garis, satu tombol. Nggak perlu rendam semalaman.' },
      { waktu: '7–11', visual: 'Time-lapse mesin bekerja: uap keluar, bilah berputar, lalu susu mengalir otomatis ke wadah. Close-up warna susu yang pekat.', display: '25 menit · otomatis', vo: 'Dua puluh lima menit, otomatis. Nggak ada yang perlu diawasi, nggak ada ampas yang harus diperas.' },
      { waktu: '11–15', visual: 'Gelas susu hangat diangkat, uapnya terlihat. Lalu cut ke keranjang dengan teks jujur soal harga.', display: 'Hemat waktu, bukan uang', vo: 'Yang kamu hemat bukan uang, tapi waktu dan repot. Kalau itu yang kamu cari, link ada di keranjang.' },
    ],
    promptAI: 'Vertical 9:16 honest review style, 15 seconds, Indonesian kitchen, warm morning light. Scene 1 (0-3s): hands pour packaged soy milk into a glass, the glass placed next to a compact soy milk maker machine, table-level camera. Scene 2 (3-7s): soybeans rinsed and poured into the machine, water filled to the line, one button pressed, macro of the control panel. Scene 3 (7-11s): time-lapse of the machine working, steam rising, blades spinning, soy milk flowing automatically into the container, macro of rich creamy color. Scene 4 (11-15s): a warm glass lifted with visible steam, then cut to a yellow shopping cart icon. Style: realistic, warm natural morning light, 50mm lens, macro details, no text, no logos.',
    cta: 'Cek di keranjang kuning',
  },

  // ---------------------------------------------------------------- k16 Inoac D23
  {
    id: 'p20',
    sku: 'KSR-INOAC-D23',
    produk: 'Kasur Busa Inoac D23 120x200',
    durasi: 10,
    pilar: 'Peringatan',
    hook: 'Kasur busa murah yang rata dalam 3 bulan — ini cara bedainnya',
    tujuan: 'Memakai konten juara like (848 suka) untuk menjual kualitas busa, bukan harga',
    segmen: [
      { waktu: '0.0–2.5', visual: 'Tangan menekan kasur busa lama di satu titik — bekas tekanan tetap ada setelah dilepas. Kamera statis, cahaya datar.', display: 'Bekas tekanan nggak balik', vo: 'Kasur busa murah itu cirinya satu: bekas tekanannya nggak balik.' },
      { waktu: '2.5–5.0', visual: 'Cut ke kasur Inoac D23: tangan menekan dengan kekuatan sama, dilepas — permukaan kembali rata seketika. Makro pori busa.', display: 'D23 · balik seketika', vo: 'Ini D23. Tekanan yang sama, dilepas, langsung rata.' },
      { waktu: '5.0–7.5', visual: 'Orang duduk lalu berbaring di kasur, badan tenggelam merata tanpa bagian yang menonjol. Kamera samping.', display: 'Tenggelam merata', vo: 'Badan tenggelam merata, nggak ada bagian yang ketekan lebih dalam.' },
      { waktu: '7.5–10.0', visual: 'Garansi ditunjukkan di label jahitan, lalu cut ke keranjang kuning.', display: 'Garansi 10 tahun', vo: 'Garansinya sepuluh tahun. Kalau kamu beli kasur tiap dua tahun, hitung ulang. Keranjang kuning.' },
    ],
    promptAI: 'Vertical 9:16 comparison and demo, 10 seconds, Indonesian bedroom, soft flat daylight. Scene 1 (0-2.5s): a hand presses into an old cheap foam mattress at one point, the indentation stays after release, static camera. Scene 2 (2.5-5s): cut to a new Inoac D23 mattress, the same pressure applied and released, the surface recovers instantly, macro of foam pores. Scene 3 (5-7.5s): a person sits then lies down, body sinks evenly with no pressure points, side angle. Scene 4 (7.5-10s): close-up of a stitched warranty label, then cut to a yellow shopping cart icon. Style: realistic, soft natural light, 35mm lens, macro detail, no text, no logos.',
    cta: 'Cek garansi di keranjang',
  },

  // ---------------------------------------------------------------- k17 COOCAA
  {
    id: 'p21',
    sku: 'TV-CC-32',
    produk: 'COOCAA 32" HD Smart TV',
    durasi: 15,
    pilar: 'Perbandingan',
    hook: 'Tiga TV 32 inci, satu pemenang untuk kamar kos',
    tujuan: 'Menang di segmen harga dengan perbandingan terbuka — produk sudah menghasilkan Rp 1,7 jt',
    segmen: [
      { waktu: '0–3', visual: 'Tiga TV 32 inci berdiri berdampingan di ruangan sama, semuanya menyala dengan gambar uji yang sama. Kamera wide simetris.', display: '3 TV · gambar sama', vo: 'Tiga TV tiga puluh dua inci, gambar yang sama, ruangan yang sama.' },
      { waktu: '3–7', visual: 'Close-up layar kiri: warna pucat, sudut pandang sempit, gambar gelap saat dilihat dari samping.', display: 'Kiri: pucat dari samping', vo: 'Yang kiri, warnanya pucat kalau dilihat dari samping.' },
      { waktu: '7–11', visual: 'Close-up layar tengah dan kanan: lebih baik, tapi label harga di bawahnya terlihat lebih tinggi. Cut ke TV COOCAA dengan sudut pandang lebar, warna tetap.', display: 'COOCAA: warna stabil', vo: 'Yang tengah dan kanan lebih bagus, tapi harganya naik satu tingkat.' },
      { waktu: '11–15', visual: 'TV COOCAA dipindah ke kamar kos sempit, dinyalakan, duduk di kasur menonton. Lalu cut ke keranjang.', display: '32" · pas untuk kos', vo: 'Yang ini warnanya stabil dari sudut mana pun, dan harganya paling masuk untuk kamar kos. Cek keranjang.' },
    ],
    promptAI: 'Vertical 9:16 comparison, 15 seconds, neutral indoor studio then small boarding room. Scene 1 (0-3s): three 32-inch TVs side by side in the same room, all showing the same test image, symmetrical wide camera. Scene 2 (3-7s): close-up of the left screen, washed-out colors, narrow viewing angle, image dims when seen from the side. Scene 3 (7-11s): close-up of the middle and right screens looking better but with higher price tags visible below, then cut to the third TV with wide viewing angle and stable colors. Scene 4 (11-15s): the chosen TV moved into a small boarding room, powered on, a person watching from the bed, then cut to a yellow shopping cart icon. Style: realistic, neutral studio light then warm room light, 35mm lens, no text, no logos.',
    cta: 'Cek harga di keranjang',
  },
]
