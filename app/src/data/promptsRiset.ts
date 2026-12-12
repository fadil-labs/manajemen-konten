import type { PromptVideo } from './prompts'

/**
 * Prompt untuk peluang hasil riset pasar (risetPasar.ts).
 *
 * Semua entri WAJIB menyambung ke SKU yang sudah ada di katalog supaya
 * Studio Video, halaman Katalog, dan keranjang affiliate memakai produk yang
 * sama. SKU baru (SOFA-DOOMIS-3S, KURSI-ERGONOMIS) dipetakan ke id kandidat
 * k18/k19 agar halaman Rencana bisa menghitung alokasi slot.
 *
 * Konvensi penulisan (sama dengan prompt lama):
 *   - 4 segmen × 2,5 dtk (10 dtk) atau 4 segmen × 3,75 dtk (15 dtk)
 *   - `display` maksimal 5 kata supaya terbaca di HP
 *   - `vo` ditulis seperti orang bicara, bukan seperti copywriting iklan
 *   - `promptAI` bahasa Inggris, tanpa teks di layar, tanpa logo
 */
export const promptRiset: PromptVideo[] = [
  // ============================================================ 1. LEMARI BESI
  {
    id: 'p22',
    sku: 'LEMARI-PANDORA-120',
    produk: 'Lemari Besi Pandora 2 Pintu 120cm',
    durasi: 15,
    pilar: 'Demo',
    hook: 'Lemari kayu 3 tahun vs lemari besi 3 tahun',
    tujuan:
      'Memindahkan audiens dari "lemari murah" ke "lemari yang tidak perlu diganti" — memperkuat alasan bayar Rp3,1 jt',
    segmen: [
      {
        waktu: '0–3.75',
        visual:
          'Kamera menyusuri sudut lemari kayu lama: rayap diplester, pintu miring, cat mengelupas. Cahaya sore dari jendela, debu terlihat.',
        display: 'Lemari kayu, tahun ke-3',
        vo: 'Lemari kayu ini umur tiga tahun. Lihat sudutnya — sudah dimakan rayap, dan pintunya tidak pernah rapat lagi.',
      },
      {
        waktu: '3.75–7.5',
        visual:
          'Tangan mengetuk pintu lemari besi tiga kali. Bunyi padat, tidak bergetar. Makro engsel dan rel geser yang tebal.',
        display: 'Besi · anti rayap',
        vo: 'Sekarang lemari besi. Ketuk — bunyinya padat, nggak ada yang bergetar. Rayap nggak punya apa pun untuk dimakan di sini.',
      },
      {
        waktu: '7.5–11.25',
        visual:
          'Lemari dibuka: gantungan baju penuh, dua saf, satu brankas kecil. Tangan menggeser pintu dengan satu jari — halus, tanpa suara berdecit.',
        display: 'Rel geser satu jari',
        vo: 'Di dalam ada gantungan, dua saf, dan brankas kecil. Pintunya digeser pakai satu jari, nggak bunyi.',
      },
      {
        waktu: '11.25–15',
        visual:
          'Cut terakhir: kamar rapi, lemari tertutup, lalu tangan menunjuk keranjang kuning. Teks kecil "120×200 cm".',
        display: 'Ukuran 120×200',
        vo: 'Kalau kamu beli lemari sekali, beli yang nggak perlu dibeli dua kali. Ukurannya seratus dua puluh kali dua ratus. Cek di keranjang.',
      },
    ],
    promptAI:
      'Vertical 9:16 cinematic comparison, 15 seconds, Indonesian bedroom, warm late-afternoon window light. Scene 1 (0-3.75s): slow camera glide past the corner of an old wooden wardrobe showing termite damage, patched holes, warped door and peeling paint, dust motes floating in the light beam. Scene 2 (3.75-7.5s): close-up hands knocking firmly on a gray steel wardrobe door three times, door does not rattle, macro detail of thick hinge and sliding rail, subtle reflection on the metal. Scene 3 (7.5-11.25s): doors open revealing hanging clothes, two safe compartments and a small vault, one finger slides the door smoothly with no squeak. Scene 4 (11.25-15s): wide shot of tidy bedroom with the closed steel wardrobe, then cut to a hand pointing at a yellow shopping cart icon. Style: realistic, natural warm light, 35mm lens, shallow depth of field, film grain, no on-screen text, no logos.',
    cta: 'Cek ukuran & harga di keranjang',
  },
  {
    id: 'p23',
    sku: 'LEMARI-PANDORA-120',
    produk: 'Lemari Besi Pandora 2 Pintu 120cm',
    durasi: 10,
    pilar: 'Problem-Solusi',
    hook: 'Kamar kos 3×3 tapi baju menumpuk di kursi',
    tujuan:
      'Menjangkau audiens anak kos / rumah tanpa ruang — mendorong perhitungan ukuran, bukan diskon',
    segmen: [
      {
        waktu: '0–2.5',
        visual:
          'Kursi penuh tumpukan baju, sebagian jatuh ke lantai. Kamera handheld rendah, ruangan sempit, lampu kamar kuning.',
        display: 'Kursi = lemari kedua',
        vo: 'Kalau kursi di kamar kamu sudah jadi lemari kedua, masalahnya bukan males nata.',
      },
      {
        waktu: '2.5–5',
        visual:
          'Meteran ditarik dari sudut kamar, angka 120 cm terlihat, lalu lemari besi didorong masuk ke sudut yang sama. Ruang gerak masih tersisa.',
        display: '120 cm, pas di sudut',
        vo: 'Masalahnya kurang ruang. Dinding seratus dua puluh senti ini pas buat lemari dua pintu, dan masih ada jalan lewat.',
      },
      {
        waktu: '5–7.5',
        visual:
          'Baju dipindah dari kursi: gantungan terisi rapi, saf ditutup, kursi jadi kosong. Time-lapse ringan, tanpa terlihat potongan kasar.',
        display: '40 potong · 2 saf',
        vo: 'Empat puluh potong baju masuk, dua saf buat barang kecil, dan kursinya balik jadi kursi.',
      },
      {
        waktu: '7.5–10',
        visual: 'Kamar bersih dari sudut pintu, lalu cut ke keranjang kuning.',
        display: 'Ukur dulu kamarmu',
        vo: 'Ukur dindingmu dulu, cek ukurannya di keranjang. Jangan beli yang nggak muat.',
      },
    ],
    promptAI:
      'Vertical 9:16 handheld problem-solution video, 10 seconds, small 3x3m Indonesian boarding-room, warm yellow ceiling lamp. Scene 1 (0-2.5s): low handheld angle on an office chair buried under a pile of clothes, a shirt slips onto the floor, cramped room. Scene 2 (2.5-5s): hands pull a measuring tape across a narrow wall, then push a steel two-door wardrobe into that corner, still leaving walking space, camera stays low. Scene 3 (5-7.5s): light time-lapse of clothes moving onto hangers, safe compartments closing, the chair becoming empty and clean. Scene 4 (7.5-10s): wide clean shot from the doorway, then cut to a yellow shopping cart icon. Style: realistic, warm practical light, 28mm lens, subtle handheld motion, no on-screen text, no logos.',
    cta: 'Ukur dulu, cek di keranjang',
  },

  // ============================================================ 2. SOFA DOOMIS
  {
    id: 'p24',
    sku: 'SOFA-DOOMIS-3S',
    produk: 'Sofa DOOMIS 3 Seater',
    durasi: 15,
    pilar: 'Problem-Solusi',
    hook: 'Ruang tamu 3×3: sofa 3 seater masih muat?',
    tujuan:
      'Menjawab keberatan utama sebelum beli sofa online (takut tidak muat) — konten paling murah untuk tarif 15,5%',
    segmen: [
      {
        waktu: '0–3.75',
        visual:
          'Ruangan kosong dengan pintu dan jendela; tangan memasang meteran di lantai membentuk kotak 3×3, garis kapur/ lakban terlihat.',
        display: '3×3 meter, apa muat?',
        vo: 'Ini ruang tamu tiga kali tiga. Pertanyaannya: sofa tiga seater muat, atau bikin ruangan jadi lorong?',
      },
      {
        waktu: '3.75–7.5',
        visual:
          'Sofa didorong masuk melewati pintu — bingkai kayu rangka terlihat saat bagian bawah terangkat. Lalu sofa diletakkan menempel dinding pendek.',
        display: 'Masuk lewat pintu 80 cm',
        vo: 'Sofanya lewat pintu delapan puluh senti. Rangkanya kayu, jadi waktu diangkat nggak melengkung.',
      },
      {
        waktu: '7.5–11.25',
        visual:
          'Tracking lambat 360 derajat: sofa, meja kecil, TV di dinding. Tangan mendorong sandaran — tidak bergeser. Tiga orang duduk berdampingan.',
        display: 'Tiga orang, masih lega',
        vo: 'Tiga orang duduk, masih ada jalan ke dapur. Sandarannya nggak bergeser waktu didorong.',
      },
      {
        waktu: '11.25–15',
        visual:
          'Cut ke sofa dijadikan tempat tidur (kalau varian sofa bed) atau pose santai, lalu keranjang kuning.',
        display: 'Cek dimensi di keranjang',
        vo: 'Dimensi lengkapnya ada di keranjang. Ukur dulu ruangmu, baru checkout.',
      },
    ],
    promptAI:
      'Vertical 9:16 spatial-demo video, 15 seconds, empty Indonesian living room, bright daylight from a side window. Scene 1 (0-3.75s): hands lay a measuring tape on the floor outlining a 3x3 meter square, masking tape marks the corners, wide low angle. Scene 2 (3.75-7.5s): a three-seater fabric sofa is carried through an 80cm doorway, wooden frame visible as it tilts, then set against the short wall. Scene 3 (7.5-11.25s): slow 360-degree tracking around the sofa with a small coffee table and wall-mounted TV, a hand pushes the backrest and it does not shift, three people sit side by side with walking space left. Scene 4 (11.25-15s): same room from the doorway, warm and calm, then cut to a yellow shopping cart icon. Style: realistic, bright natural light, 24mm lens, smooth gimbal movement, no on-screen text, no logos.',
    cta: 'Cek dimensi di keranjang',
  },
  {
    id: 'p25',
    sku: 'SOFA-DOOMIS-3S',
    produk: 'Sofa DOOMIS 3 Seater',
    durasi: 10,
    pilar: 'Harga',
    hook: 'Sofa baru Rp1 jutaan? Ini yang tidak diceritakan',
    tujuan:
      'Menurunkan keraguan harga — mengubah "murah berarti jelek" menjadi "murah karena rangka, bukan karena busa"',
    segmen: [
      {
        waktu: '0–2.5',
        visual:
          'Tangan membalik sofa perlahan sampai bagian bawah terlihat: rangka kayu, anyaman karet, busa. Kamera makro bergerak menyusuri.',
        display: 'Kita bongkar dulu',
        vo: 'Sebelum percaya harga satu jutaan, kita lihat isinya dulu.',
      },
      {
        waktu: '2.5–5',
        visual:
          'Jari menekan busa dudukan dalam-dalam, lalu dilepas — kembali dalam satu detik. Close-up pori busa.',
        display: 'Balik <1 detik',
        vo: 'Busanya balik ke bentuk dalam satu detik. Yang bikin sofa mahal itu bukan kainnya, tapi busa dan rangkanya.',
      },
      {
        waktu: '5–7.5',
        visual:
          'Dua orang duduk dan bergerak di satu sisi; sisi lain nyaris tidak berguncang. Kamera statis dari samping.',
        display: 'Sisi lain nggak goyang',
        vo: 'Kalau satu orang bergerak, sisi lainnya nggak ikut goyang.',
      },
      {
        waktu: '7.5–10',
        visual: 'Sofa terpasang rapi di ruang tamu, lalu keranjang kuning.',
        display: 'Harga di keranjang',
        vo: 'Harga dan ukurannya ada di keranjang kuning. Cek sebelum kehabisan warna.',
      },
    ],
    promptAI:
      'Vertical 9:16 product teardown video, 10 seconds, modern Indonesian living room, soft daylight. Scene 1 (0-2.5s): hands tilt a fabric sofa on its back revealing wooden frame, elastic webbing and foam layers, slow macro glide. Scene 2 (2.5-5s): fingers press deep into the seat foam and release, foam rebounds within a second, macro texture of porous foam. Scene 3 (5-7.5s): static side angle, two people sit and shift on one end while the other end stays still. Scene 4 (7.5-10s): the sofa placed neatly in a tidy living room, then cut to a yellow shopping cart icon. Style: realistic, soft natural light, 50mm lens, macro detail, shallow depth of field, no on-screen text, no logos.',
    cta: 'Harga & ukuran di keranjang',
  },

  // ============================================================ 3. KASUR
  {
    id: 'p26',
    sku: 'KSR-INOAC-D23',
    produk: 'Kasur Inoac D23 180×200',
    durasi: 15,
    pilar: 'Perbandingan',
    hook: 'Kasur Rp1,8 juta vs Rp3 juta: yang mahal menang di mana?',
    tujuan:
      'Membenarkan pembelian kasur menengah — bukan menyerang produk mahal, tapi menghitung nilai per tahun',
    segmen: [
      {
        waktu: '0–3.75',
        visual:
          'Dua kasur berdampingan di kamar: satu tebal 30 cm berlabel premium, satu Inoac 23 cm. Kamera dari samping, meteran vertikal.',
        display: 'Beda 7 cm, beda Rp1,2 jt',
        vo: 'Beda tujuh senti, beda satu koma dua juta. Yang mahal menang di mana?',
      },
      {
        waktu: '3.75–7.5',
        visual:
          'Tangan menekan kedua kasur bersamaan dengan kekuatan sama. Kasur kiri tenggelam lebih dalam dan lebih lama kembali.',
        display: 'Busa: padat vs empuk',
        vo: 'Yang mahal lebih empuk, tapi lambat balik. Inoac lebih padat — dan untuk punggung, padat itu bukan berarti keras.',
      },
      {
        waktu: '7.5–11.25',
        visual:
          'Satu orang berguling di tepi kasur Inoac, lalu duduk di tepi — tepinya tidak melengkung jauh. Close-up sudut kasur.',
        display: 'Tepi nggak melendut',
        vo: 'Ini yang biasanya bikin kasur murah kelihatan murah: tepinya melendut. Yang ini nggak.',
      },
      {
        waktu: '11.25–15',
        visual:
          'Kamar rapi, sprei terpasang, matahari pagi. Lalu teks hitungan sederhana dan keranjang kuning.',
        display: 'Rp4.900 per malam',
        vo: 'Kalau dipakai lima tahun, kasur ini sekitar empat ribu sembilan ratus per malam. Lebih murah dari parkir. Cek ukurannya di keranjang.',
      },
    ],
    promptAI:
      'Vertical 9:16 comparison video, 15 seconds, minimal Indonesian bedroom, soft morning light. Scene 1 (0-3.75s): side profile of two mattresses standing next to each other, one 30cm premium and one 23cm foam, a measuring tape running vertically beside them. Scene 2 (3.75-7.5s): two hands press both mattresses at the same time, the left sinks deeper and recovers slower, the right is denser and rebounds faster, macro of foam surface. Scene 3 (7.5-11.25s): a person rolls to the edge of the foam mattress then sits on the edge, the corner does not collapse much, low angle close-up. Scene 4 (11.25-15s): tidy bed with sheets and morning sun through curtains, then cut to a yellow shopping cart icon. Style: realistic, soft natural morning light, 35mm lens, shallow depth of field, subtle grain, no on-screen text, no logos.',
    cta: 'Cek ukuran di keranjang',
  },
  {
    id: 'p27',
    sku: 'KSR-AVENCO-160',
    produk: 'Kasur Avenco 160×200',
    durasi: 10,
    pilar: 'Peringatan',
    hook: 'Beli kasur 160 tanpa ukur kamar = salah beli',
    tujuan:
      'Mencegah retur karena ukuran — konten penyaring yang menaikkan kualitas klik, bukan jumlah tayangan',
    segmen: [
      {
        waktu: '0–2.5',
        visual:
          'Kasur 160×200 diletakkan di kamar sempit — pintu lemari tidak bisa dibuka. Kamera statis dari pintu, ruangan terasa sesak.',
        display: '160 di kamar 2,5 m',
        vo: 'Kasur seratus enam puluh ini salah kamar. Lihat, pintu lemarinya nggak bisa dibuka.',
      },
      {
        waktu: '2.5–5',
        visual:
          'Tangan menggambar di lantai dengan lakban: kotak 160×200, lalu sisa ruang di kaki kasur hanya selebar telapak kaki.',
        display: 'Sisa 50 cm',
        vo: 'Sisa di kaki kasur cuma lima puluh senti. Cukup buat lewat, nggak cukup buat lemari.',
      },
      {
        waktu: '5–7.5',
        visual:
          'Cut ke kamar lain yang lebih lebar 3×3,5: kasur 160 pas, dua nakas masih masuk, lemari terbuka penuh.',
        display: 'Kamar 3×3,5 = pas',
        vo: 'Buat kamar tiga kali tiga setengah, baru ini pas. Dua nakas masih masuk.',
      },
      {
        waktu: '7.5–10',
        visual: 'Meteran digulung, teks ukuran di layar, lalu keranjang kuning.',
        display: 'Ukur dulu: 160×200',
        vo: 'Ukur kamarmu dulu. Kalau sisanya di bawah enam puluh senti, turun ke seratus dua puluh. Link ukuran di keranjang.',
      },
    ],
    promptAI:
      'Vertical 9:16 room-size warning video, 10 seconds, two different Indonesian bedrooms. Scene 1 (0-2.5s): static shot from the doorway of a narrow bedroom where a 160x200 mattress blocks the wardrobe door from opening, cramped and slightly dim. Scene 2 (2.5-5s): hands mark a 160x200 rectangle on the floor with tape, only a narrow strip of floor left at the foot of the bed, measured against a foot. Scene 3 (5-7.5s): cut to a wider 3x3.5m bedroom where the same mattress fits with two nightstands and a fully open wardrobe, bright and airy. Scene 4 (7.5-10s): hands roll up the measuring tape, then cut to a yellow shopping cart icon. Style: realistic, natural daylight, 28mm lens for cramped room and 35mm for the wide room, no on-screen text, no logos.',
    cta: 'Ukur dulu: 160×200',
  },

  // ============================================================ 4. KURSI KERJA
  {
    id: 'p28',
    sku: 'KURSI-VELOMAX',
    produk: 'Kursi VeloMax Ergonomis',
    durasi: 15,
    pilar: 'Demo',
    hook: 'Duduk 8 jam: kursi makan vs kursi kerja',
    tujuan:
      'Membuat biaya sakit punggung terasa nyata — alasan beli kursi Rp900rb tanpa menyebut diskon',
    segmen: [
      {
        waktu: '0–3.75',
        visual:
          'Time-lapse: satu orang bekerja di meja, kamera dari samping. Jam dinding berputar. Ia mulai menggeser posisi duduk, menyandarkan punggung ke kursi makan.',
        display: 'Jam ke-3: mulai geser',
        vo: 'Tiga jam kerja, dan dia sudah mulai geser-geser posisi. Kursinya kursi makan.',
      },
      {
        waktu: '3.75–7.5',
        visual:
          'Close-up punggung bawah dan sandaran kursi makan yang lurus — hanya menempel di satu titik. Tangan memijat pinggang.',
        display: 'Sandaran cuma 1 titik',
        vo: 'Sandarannya lurus, jadi cuma satu titik yang kena. Sisanya ditahan otot pinggang.',
      },
      {
        waktu: '7.5–11.25',
        visual:
          'Cut: kursi kerja VeloMax. Tangan memutar kenop tinggi, lalu mengunci sandaran (recline) dan mengatur lumbal. Orang itu duduk, bahu langsung turun.',
        display: 'Lumbal + tinggi + recline',
        vo: 'Kursi kerja punya tiga hal yang kursi makan nggak punya: penopang pinggang, tinggi yang bisa disetel, dan sandaran yang bisa dikunci.',
      },
      {
        waktu: '11.25–15',
        visual:
          'Kembali ke time-lapse jam ke-8: postur masih tegak, ia mengetik santai. Cut ke keranjang kuning.',
        display: 'Jam ke-8: masih tegak',
        vo: 'Jam ke delapan, punggungnya masih tegak. Ini bukan soal gaya, ini soal besok masih bisa kerja.',
      },
    ],
    promptAI:
      'Vertical 9:16 posture comparison video, 15 seconds, small home-office corner in Indonesia, daylight from a window. Scene 1 (0-3.75s): side-view time-lapse of a person working at a desk with a wall clock spinning, starting to shift position and arch their back against a dining chair. Scene 2 (3.75-7.5s): close-up of lower back and the straight dining-chair backrest touching only one point, hand massaging the lower back. Scene 3 (7.5-11.25s): cut to an ergonomic office chair, hands adjust height knob, lock the recline and set lumbar support, the person sits down and shoulders visibly relax. Scene 4 (11.25-15s): time-lapse back to working upright at hour eight, calm typing, then cut to a yellow shopping cart icon. Style: realistic, natural window light, 35mm lens, shallow depth of field, no on-screen text, no logos.',
    cta: 'Cek tinggi & harga di keranjang',
  },
  {
    id: 'p29',
    sku: 'KURSI-VELOMAX',
    produk: 'Kursi VeloMax Ergonomis',
    durasi: 10,
    pilar: 'Peringatan',
    hook: 'Kursi gaming Rp800rb yang patah di bulan ke-4',
    tujuan:
      'Menyaring pembeli berkualitas: mengajarkan apa yang harus dicek, bukan menjatuhkan kompetitor',
    segmen: [
      {
        waktu: '0–2.5',
        visual:
          'Kursi gaming murah dibalik. Bagian kaki (star base) retak di sambungan, satu roda lepas. Kamera makro.',
        display: 'Bulan ke-4',
        vo: 'Kursi delapan ratus ribu ini patah di bulan keempat. Bukan karena dipakai kasar.',
      },
      {
        waktu: '2.5–5',
        visual:
          'Jari menunjuk sambungan las yang tipis dan plastik retak pada dudukan hidrolik.',
        display: 'Plastik, bukan besi',
        vo: 'Kakinya plastik, sambungannya tipis. Berat badanmu ditahan oleh bagian ini setiap hari.',
      },
      {
        waktu: '5–7.5',
        visual:
          'Cut ke kursi VeloMax: kaki besi utuh, kayu/besi bergaris tebal. Tangan mengangkat kursi dan menjatuhkannya ringan — tidak bergetar.',
        display: 'Kaki besi · tidak goyang',
        vo: 'Yang ini kakinya besi. Diangkat, dijatuhin, nggak ada bunyi kresek.',
      },
      {
        waktu: '7.5–10',
        visual: 'Orang duduk dan mencondongkan badan ke depan — kursi stabil. Keranjang kuning.',
        display: 'Cek 3 hal ini',
        vo: 'Sebelum beli, cek tiga: kaki, hidrolik, dan sandaran. Kalau kakinya plastik, skip.',
      },
    ],
    promptAI:
      'Vertical 9:16 durability-check video, 10 seconds, Indonesian home office, neutral daylight. Scene 1 (0-2.5s): a cheap gaming chair flipped upside down, cracked plastic star base joint, one caster detached, macro close-up, slightly worn look. Scene 2 (2.5-5s): finger points at a thin weld joint and cracked plastic around the gas lift housing. Scene 3 (5-7.5s): cut to a sturdy office chair with metal base and thicker ribs, hands lift and drop it lightly, it does not rattle. Scene 4 (7.5-10s): person sits and leans forward, chair stays stable, then cut to a yellow shopping cart icon. Style: realistic, neutral daylight, 50mm lens for macro and 35mm wide, shallow depth of field, no on-screen text, no logos.',
    cta: 'Cek kaki & hidrolik di keranjang',
  },

  // ============================================================ 5. RAK PIRING
  {
    id: 'p30',
    sku: 'RAK-NAIBA-5S',
    produk: 'Rak Piring NAIBA 5 Susun',
    durasi: 10,
    pilar: 'Problem-Solusi',
    hook: 'Wastafel penuh piring: berapa menit beres?',
    tujuan:
      'Menjual waktu, bukan rak — menunjukkan beda 12 menit vs 4 menit setelah piring ditiriskan',
    segmen: [
      {
        waktu: '0–2.5',
        visual:
          'Wastafel penuh piring & gelas, air menetes, meja penuh. Kamera statis dari pintu dapur, lampu pagi.',
        display: 'Piring numpuk di wastafel',
        vo: 'Ini yang terjadi kalau nggak ada tempat meniriskan: piring numpuk di wastafel, dan kamu malas cuci lagi.',
      },
      {
        waktu: '2.5–5',
        visual:
          'Time-lapse: tangan menyusun piring ke rak 5 susun, gelas ke tingkat atas, mangkuk di bawah. Air menetes ke baki.',
        display: '30 piring · 5 tingkat',
        vo: 'Tiga puluh piring masuk ke lima tingkat. Airnya jatuh ke baki, bukan ke meja.',
      },
      {
        waktu: '5–7.5',
        visual:
          'Wastafel kosong, meja kering, tangan mengelap permukaan sekali. Counter-time di layar: 4 menit.',
        display: 'Wastafel kosong: 4 menit',
        vo: 'Empat menit, wastafel kosong, meja kering.',
      },
      {
        waktu: '7.5–10',
        visual: 'Rak berisi penuh, dapur rapi, lalu keranjang kuning.',
        display: 'Cek ukuran di keranjang',
        vo: 'Ukur lebar meja dapurmu dulu — rak ini butuh empat puluh senti. Link di keranjang.',
      },
    ],
    promptAI:
      'Vertical 9:16 kitchen problem-solution video, 10 seconds, compact Indonesian kitchen, warm morning light. Scene 1 (0-2.5s): static shot from the doorway of a sink overflowing with plates and glasses, water dripping, crowded countertop. Scene 2 (2.5-5s): light time-lapse of hands stacking thirty plates into a five-tier metal dish rack, glasses on the top tier, bowls below, water dripping into a tray. Scene 3 (5-7.5s): empty sink, dry counter, a hand wipes the surface once, clean and calm. Scene 4 (7.5-10s): the loaded rack in a tidy kitchen, then cut to a yellow shopping cart icon. Style: realistic, warm morning light, 28mm lens, natural handheld feel, no on-screen text, no logos.',
    cta: 'Ukur meja dapurnya dulu',
  },

  // ============================================================ 6. MESIN CUCI MINI
  {
    id: 'p31',
    sku: 'MESIN-CUCI-MINI',
    produk: 'Mesin Cuci Mini Portabel PANDAGOMA',
    durasi: 15,
    pilar: 'Perbandingan',
    hook: 'Cuci tangan vs mesin mini: 3 kemeja, siapa lebih bersih?',
    tujuan:
      'Membuktikan fungsi tanpa berlebihan — menargetkan anak kos & penghuni tanpa mesin cuci',
    segmen: [
      {
        waktu: '0–3.75',
        visual:
          'Dua ember: kiri cuci tangan dengan sabun, kanan mesin mini. Tiga kemeja putih kotor (krah & ketiak) dimasukkan masing-masing.',
        display: '3 kemeja, 2 cara',
        vo: 'Tiga kemeja putih, dua cara. Yang kiri cuci tangan lima belas menit. Yang kanan mesin mini.',
      },
      {
        waktu: '3.75–7.5',
        visual:
          'Close-up mesin mini: air berputar, busa bergerak. Cut ke tangan mengucek dengan jari yang mulai lelah. Timer di layar berjalan.',
        display: '15 menit vs 12 menit',
        vo: 'Cuci tangan butuh lima belas menit dan dua tangan. Mesin ini dua belas menit, dan kamu bisa sambil mandi.',
      },
      {
        waktu: '7.5–11.25',
        visual:
          'Kemeja dijemur berdampingan. Makro krah: keduanya bersih, tapi kemeja mesin sedikit lebih rata (tidak kusut bekas perasan tangan).',
        display: 'Beda di kusut, bukan di bersih',
        vo: 'Hasil bersihnya mirip. Bedanya di kusut — yang diperas tangan lebih kusut karena tenagamu nggak merata.',
      },
      {
        waktu: '11.25–15',
        visual:
          'Mesin mini di sudut kamar mandi kos, ukurannya dibandingkan ember. Keranjang kuning.',
        display: 'Muat 3–4 potong',
        vo: 'Jujur: ini bukan pengganti mesin cuci keluarga. Ini buat tiga sampai empat potong, buat yang nggak punya tempat.',
      },
    ],
    promptAI:
      'Vertical 9:16 honest comparison video, 15 seconds, small Indonesian boarding-house bathroom, cool daylight. Scene 1 (0-3.75s): two buckets side by side, one with soapy water, one a portable mini washing machine, three white shirts with dirty collars and underarms placed into each. Scene 2 (3.75-7.5s): close-up of water swirling and foam inside the mini washer, cut to hands scrubbing by hand getting tired, a timer ticking. Scene 3 (7.5-11.25s): both shirts hanging to dry side by side, macro of the collars, both clean but the hand-washed one more wrinkled. Scene 4 (11.25-15s): the mini washer in the corner next to a bucket showing its size, then cut to a yellow shopping cart icon. Style: realistic, cool natural bathroom light, 35mm lens, macro detail, no on-screen text, no logos.',
    cta: 'Cek kapasitas di keranjang',
  },

  // ============================================================ 7. LEMARI PLASTIK SUSUN
  {
    id: 'p32',
    sku: 'LEMARI-PLASTIK-4T',
    produk: 'Lemari Plastik Susun 4 Tingkat',
    durasi: 10,
    pilar: 'Demo',
    hook: 'Rakit lemari 10 menit, tanpa alat',
    tujuan:
      'Menghilangkan rasa takut "tidak bisa rakit" — produk murah bervolume untuk audiens kos',
    segmen: [
      {
        waktu: '0–2.5',
        visual:
          'Kardus dibuka: panel-panel plastik ditumpuk di lantai. Tangan menunjukkan tidak ada obeng/baut, hanya konektor.',
        display: 'Tanpa alat, tanpa baut',
        vo: 'Isinya cuma panel dan konektor. Nggak butuh obeng, nggak butuh tukang.',
      },
      {
        waktu: '2.5–5',
        visual:
          'Time-lapse: panel disusun ke atas, tiap tingkat diklik — bunyi klik terasa. Kamera statis, tangan bergerak cepat.',
        display: 'Klik. Klik. Klik.',
        vo: 'Tinggal disusun dan diklik. Satu tingkat, dua tingkat, empat tingkat.',
      },
      {
        waktu: '5–7.5',
        visual:
          'Lemari selesai, dibuka: 40 potong baju dilipat dan dimasukkan per tingkat, gorden transparan ditutup.',
        display: '40 potong · 4 tingkat',
        vo: 'Empat puluh potong baju, satu tingkat buat handuk. Gordennya nutup debu.',
      },
      {
        waktu: '7.5–10',
        visual: 'Lemari di sudut kamar, kamar rapi. Teks "10 menit" lalu keranjang kuning.',
        display: '10 menit selesai',
        vo: 'Sepuluh menit, selesai. Kalau tiap minggu baju numpuk di kursi, ini solusi paling murah.',
      },
    ],
    promptAI:
      'Vertical 9:16 assembly video, 10 seconds, small Indonesian bedroom, natural window light. Scene 1 (0-2.5s): hands open a cardboard box and lay plastic panels and connectors on the floor, showing there are no tools or screws. Scene 2 (2.5-5s): static camera, light time-lapse of panels stacking upward tier by tier, each tier clicking into place, quick hand movement. Scene 3 (5-7.5s): finished four-tier plastic wardrobe opens, forty folded clothes placed tier by tier, transparent curtain closed. Scene 4 (7.5-10s): wardrobe in the corner of a tidy room, then cut to a yellow shopping cart icon. Style: realistic, soft natural light, 35mm lens, crisp stop-motion feel, no on-screen text, no logos.',
    cta: 'Cek ukuran di keranjang',
  },

  // ============================================================ 8. RAK SUDUT BERODA (pelengkap keranjang)
  {
    id: 'p33',
    sku: 'RAK-SUDUT-4T',
    produk: 'Rak Susun 4 Tingkat Beroda',
    durasi: 10,
    pilar: 'Problem-Solusi',
    hook: 'Sudut kamar kosong jadi tempat penyimpanan',
    tujuan:
      'Konten murah untuk menarik audiens kamar kecil; produk pelengkap keranjang, bukan produk utama',
    segmen: [
      {
        waktu: '0–2.5',
        visual:
          'Sudut kamar kosong, lantai berdebu, ada kabel. Kamera statis rendah menyorot sudut.',
        display: 'Sudut ini cuma 50 cm',
        vo: 'Sudut ini cuma lima puluh senti. Di kamar kos, itu sayang.',
      },
      {
        waktu: '2.5–5',
        visual:
          'Rak 4 tingkat didorong masuk. Roda berputar. Tangan menaruh buku, skincare, dan kotak kecil per tingkat.',
        display: '4 tingkat · beroda',
        vo: 'Rak empat tingkat, ada rodanya. Buku di bawah, skincare di tengah, barang kecil di atas.',
      },
      {
        waktu: '5–7.5',
        visual:
          'Tangan mendorong rak keluar-masuk sudut — lancar, roda tidak macet. Close-up roda.',
        display: 'Disapu pun gampang',
        vo: 'Disapu jadi gampang karena bisa digeser. Nggak ada lagi debu yang nggak terjangkau.',
      },
      {
        waktu: '7.5–10',
        visual: 'Sudut rapi, kamar terlihat lebih luas. Keranjang kuning.',
        display: 'Cek muatan rak',
        vo: 'Jangan taruh yang berat di tingkat atas ya. Link di keranjang.',
      },
    ],
    promptAI:
      'Vertical 9:16 small-space makeover, 10 seconds, Indonesian boarding-room corner, warm lamp light. Scene 1 (0-2.5s): low static shot of an empty dusty corner with a loose cable, about 50cm wide. Scene 2 (2.5-5s): a four-tier rolling rack is pushed into the corner, wheels turning, hands place books on the bottom, skincare in the middle, small boxes on top. Scene 3 (5-7.5s): hand pushes the rack in and out of the corner smoothly, macro of the casters. Scene 4 (7.5-10s): the tidy corner makes the room look bigger, then cut to a yellow shopping cart icon. Style: realistic, warm indoor lamp light, 28mm lens, subtle handheld, no on-screen text, no logos.',
    cta: 'Link di keranjang',
  },

  // ============================================================ 9. SINK FOGFIT
  {
    id: 'p34',
    sku: 'SINK-FOGFIT',
    produk: 'Kitchen Sink FOGFIT Multifungsi',
    durasi: 15,
    pilar: 'Perbandingan',
    hook: 'Dapur dengan satu wastafel kecil: ini yang bisa diubah',
    tujuan:
      'Menaikkan tiket besar di dapur — menampilkan biaya pemasangan secara jujur agar tidak ada retur kecewa',
    segmen: [
      {
        waktu: '0–3.75',
        visual:
          'Wastafel lama: satu bak kecil, talenan di atasnya karena tidak ada ruang. Piring ditumpuk di samping.',
        display: '1 bak kecil',
        vo: 'Satu bak kecil. Talenan ditaruh di atas wastafel karena nggak ada tempat lain.',
      },
      {
        waktu: '3.75–7.5',
        visual:
          'Sink baru dibuka dari kardus: bak ganda, talenan bawaan, keranjang cuci. Tangan menggeser aksesorinya — seperti puzzle.',
        display: 'Bak ganda + aksesori',
        vo: 'Bak ganda. Talenan, keranjang cuci, dan peniris semuanya jadi satu sistem yang bisa digeser.',
      },
      {
        waktu: '7.5–11.25',
        visual:
          'Time-lapse pemasangan: tukang membuka wastafel lama, memasang yang baru, sealant putih, lalu air mengalir. Teks kecil "1 hari".',
        display: 'Pasang: 1 hari · tukang',
        vo: 'Jujur: ini butuh tukang, dan satu hari. Biaya pemasangan di luar harga sink.',
      },
      {
        waktu: '11.25–15',
        visual:
          'Dapur selesai: talenan terpasang, piring di peniris, dapur terlihat lebih lebar. Keranjang kuning.',
        display: 'Dapur terasa lebih luas',
        vo: 'Hasilnya dapur terasa satu meter lebih luas, karena nggak ada lagi talenan di sofa. Ukur dulu lubang wastafelmu.',
      },
    ],
    promptAI:
      'Vertical 9:16 kitchen upgrade video, 15 seconds, small Indonesian kitchen, daylight. Scene 1 (0-3.75s): old single-bowl sink with a cutting board placed on top because there is no counter space, plates stacked beside it. Scene 2 (3.75-7.5s): a new double-bowl sink unboxed, built-in cutting board, washing basket and colander, hands slide the accessories like puzzle pieces. Scene 3 (7.5-11.25s): time-lapse of installation, old sink removed, new one placed, white sealant applied, water running, tools and a worker visible. Scene 4 (11.25-15s): finished kitchen with cutting board in place, plates in the rack, the space feeling wider, then cut to a yellow shopping cart icon. Style: realistic, natural daylight, 28mm lens, documentary feel, no on-screen text, no logos.',
    cta: 'Ukur lubang wastafel dulu',
  },

  // ============================================================ 10. DEHUMIDIFIER
  {
    id: 'p35',
    sku: 'SOSEKI-SOY-10',
    produk: 'Xiaomi Smart Dehumidifier Lite 12L',
    durasi: 15,
    pilar: 'Problem-Solusi',
    hook: 'Kenapa kasur selalu terasa lembap?',
    tujuan:
      'Menyambung produk ke konten kasur — mengubah audiens kasur menjadi pembeli dehumidifier, dan sebaliknya',
    segmen: [
      {
        waktu: '0–3.75',
        visual:
          'Hygrometer digital di kamar: angka kelembapan 82%. Tangan menyentuh sprei dan menempel sedikit. Lampu kamar sore.',
        display: '82% — ini masalahnya',
        vo: 'Kelembapan kamar delapan puluh dua persen. Inilah kenapa kasurmu terasa lembap walau baru dicuci spreinya.',
      },
      {
        waktu: '3.75–7.5',
        visual:
          'Dehumidifier dinyalakan, roda digeser ke samping kasur. Udara keluar dari ventilasi, kabel tertata.',
        display: 'Nyalakan, tinggal 4 jam',
        vo: 'Nyalakan empat jam, sambil kamu kerja atau tidur. Ini nggak perlu dipantau.',
      },
      {
        waktu: '7.5–11.25',
        visual:
          'Close-up tangki air: tetesan mengalir ke dalam, level air naik. Tangan mengangkat tangki dan menuangnya — banyak.',
        display: 'Air yang tadinya di kasur',
        vo: 'Ini air yang tadinya ada di kasur dan baju di lemari. Dituang tiap satu sampai dua hari.',
      },
      {
        waktu: '11.25–15',
        visual:
          'Hygrometer di angka 58%. Tangan menekan sprei lagi — kering. Cut ke keranjang kuning.',
        display: '82% → 58%',
        vo: 'Dari delapan puluh dua ke lima puluh delapan. Buat kamar yang kasurnya selalu dingin-lembap, ini yang pertama harus dibenahi.',
      },
    ],
    promptAI:
      'Vertical 9:16 problem-solution video, 15 seconds, Indonesian bedroom, warm late-afternoon light. Scene 1 (0-3.75s): digital hygrometer on a nightstand showing 82 percent, a hand touches the bedsheet and it feels slightly damp or sticky. Scene 2 (3.75-7.5s): a dehumidifier powers on, wheels rolled next to the bed, air blowing from the vent, neat cable. Scene 3 (7.5-11.25s): macro of water dripping into the tank, water level rising, hand lifts the tank and pours out a surprising amount. Scene 4 (11.25-15s): hygrometer now 58 percent, hand presses the bedsheet again and it feels dry, then cut to a yellow shopping cart icon. Style: realistic, warm practical light, 35mm lens, macro detail, no on-screen text, no logos.',
    cta: 'Cek kapasitas 12L di keranjang',
  },

  // ============================================================ 11. PELENGKAP: VACUUM KASUR
  {
    id: 'p36',
    sku: 'VACUUM-KASUR-UV',
    produk: 'Vacuum Kasur UV Portabel',
    durasi: 10,
    pilar: 'Demo',
    hook: 'Kasur yang kelihatan bersih, setelah divacuum',
    tujuan:
      'Konten demo visual untuk audiens kasur — produk pelengkap keranjang, bukan konten utama',
    segmen: [
      {
        waktu: '0–2.5',
        visual:
          'Sprei dibuka, kasur putih terlihat bersih. Tangan menggosok permukaan — tidak ada yang terlihat.',
        display: 'Kelihatan bersih',
        vo: 'Kasur ini kelihatan bersih. Kita coba vacum sebentar.',
      },
      {
        waktu: '2.5–5',
        visual:
          'Vacuum dijalankan pelan di atas kasur, 30 detik. Filter kaca penampung mulai berisi serbuk abu-abu.',
        display: '30 detik, 1 sisi',
        vo: 'Tiga puluh detik satu sisi. Lihat penampungnya.',
      },
      {
        waktu: '5–7.5',
        visual:
          'Makro filter dibuka: serbuk halus abu-abu menumpuk. Tangan menunjukkan jumlahnya ke kamera.',
        display: 'Ini dari kasurmu',
        vo: 'Itu debu, serpihan kulit, dan sisa deterjen yang jadi makanan tungau. Bukan kotoran yang kelihatan.',
      },
      {
        waktu: '7.5–10',
        visual: 'Vacuum disimpan di samping kasur. Keranjang kuning.',
        display: 'Kasur & vacuum',
        vo: 'Kalau kasurmu bikin gatal, ini langkah pertama. Link di keranjang.',
      },
    ],
    promptAI:
      'Vertical 9:16 visual proof demo, 10 seconds, Indonesian bedroom, bright natural light. Scene 1 (0-2.5s): bedsheet pulled back revealing a clean-looking white mattress, hand rubs the surface, nothing visible. Scene 2 (2.5-5s): a handheld UV mattress vacuum runs slowly over the mattress for 30 seconds, transparent filter canister filling with gray dust. Scene 3 (5-7.5s): macro of the opened filter showing a mound of fine gray dust, hand holds it up to the camera. Scene 4 (7.5-10s): vacuum stored beside the bed, then cut to a yellow shopping cart icon. Style: realistic, bright natural light, 50mm macro lens, shallow depth of field, no on-screen text, no logos, avoid any medical or health claims.',
    cta: 'Link di keranjang',
  },

  // ============================================================ 12. PELENGKAP: LAMPU SENSOR
  {
    id: 'p37',
    sku: 'LAMPU-SENSOR-LED',
    produk: 'Lampu LED Sensor Gerak Kabinet',
    durasi: 10,
    pilar: 'Demo',
    hook: 'Lemari gelap jam 5 pagi',
    tujuan:
      'Konten estetika tanpa bicara — menarik audiens baru murah, lalu arahkan ke kasur/lemari di keranjang',
    segmen: [
      {
        waktu: '0–2.5',
        visual:
          'Kamar gelap, jam 5 pagi (jam di dinding). Tangan meraba-raba mencari baju di lemari. Suara gesekan hanger.',
        display: 'Jam 5, lemari gelap',
        vo: '',
      },
      {
        waktu: '2.5–5',
        visual:
          'Tangan mendekat ke lemari — lampu menyala otomatis, cahaya hangat menerangi baju. Tanpa suara, hanya ambient.',
        display: 'Sensor gerak',
        vo: '',
      },
      {
        waktu: '5–7.5',
        visual:
          'Close-up: tangan memilih baju dengan jelas, tanpa menyalakan lampu kamar. Pasangan di kasur masih tidur, tidak terganggu.',
        display: 'Nggak ganggu yang tidur',
        vo: '',
      },
      {
        waktu: '7.5–10',
        visual:
          'Lampu mati sendiri saat tangan menjauh. Cut ke keranjang kuning + teks "tanpa bor".',
        display: 'Mati sendiri · tanpa bor',
        vo: '',
      },
    ],
    promptAI:
      'Vertical 9:16 silent ASMR-style product video, 10 seconds, dark Indonesian bedroom at 5am, tiny wall clock visible. Scene 1 (0-2.5s): near-dark room, a hand fumbles through a wardrobe searching for clothes, sound of plastic hangers sliding. Scene 2 (2.5-5s): hand approaches the wardrobe, a warm LED strip light turns on automatically inside, revealing clothes, no talking. Scene 3 (5-7.5s): close-up of hand picking a shirt clearly without turning on the room light, a partner sleeping in the bed nearby undisturbed. Scene 4 (7.5-10s): light fades off automatically as the hand moves away, then cut to a yellow shopping cart icon. Style: moody low-key lighting, warm LED practical light, 35mm lens, shallow depth of field, no on-screen text, no logos.',
    cta: 'Tanpa bor · link di keranjang',
  },
]

/** SKU baru yang dipakai prompt riset → id kandidat (agar terhubung ke UI kandidat) */
export const skuRisetBaru: Record<string, string> = {
  'SOFA-DOOMIS-3S': 'k18',
  'KURSI-ERGONOMIS': 'k19',
  'RAK-NAIBA-5S': 'k20',
  'MESIN-CUCI-MINI': 'k21',
  'LEMARI-PLASTIK-4T': 'k22',
  'RAK-SUDUT-4T': 'k23',
  'SINK-FOGFIT': 'k12',
  'VACUUM-KASUR-UV': 'k24',
  'LAMPU-SENSOR-LED': 'k25',
}
