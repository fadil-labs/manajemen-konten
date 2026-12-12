# KontenOps — catatan Supabase & Vercel

## 1. Supabase

Project **kontenops** (satu pengguna, tanpa login).

| Hal | Nilai |
|---|---|
| Ref project | `wkopssdnfxfyageyktqq` |
| URL | `https://wkopssdnfxfyageyktqq.supabase.co` |
| Region | `ap-southeast-1` (Singapore) |
| Organisasi | `fadil-labs` (`gcasvpvqhcfmhtflktbx`) |

### Isi tabel (terverifikasi)

| Tabel | Isi |
|---|---|
| `produk` | 19 produk (k01–k19) + brand, tayangan 30 hari, biaya produksi |
| `reward_harian` | 30 hari (12 Nov – 11 Des 2026), total **Rp 1.567.180** — sama dengan screenshot |
| `gmv_harian` | GMV 12 Des 2026, 5 baris, total **Rp 10.772.800** |
| `konten` | 10 konten teratas (arsip) |
| `aliran_pendapatan` | 10 kanal, 1 aktif |
| `prompt_video` | kosong (prompt bawaan hidup di `app/src/data/prompts*.ts`) |
| `verifikasi_produk` | kosong, siap diisi saat Anda cek komisi asli |

View: `v_reward_ringkas`, `v_tayangan_vs_gmv`. Skema lengkap: `schema.sql`.

### Keamanan (baca ini)

Aplikasi statis, jadi anon key ada di dalam bundle dan bisa dilihat siapa pun.

- **Membaca**: terbuka untuk role `anon`. Siapa pun yang punya URL aplikasi bisa melihat data.
- **Menulis**: hanya lolos bila request membawa header `x-tulis` yang isinya SHA-256 dari
  `kontenops:<PIN>`. Nilai hash-nya ada di policy RLS dan di `app/src/lib/tulis.ts`.
- **PIN awal: `1234`.** Segera ganti dari halaman Input Data → *Ganti PIN*.

**Penting:** tombol *Ganti PIN* di aplikasi hanya mengubah hash di browser, sedangkan policy
RLS masih memakai hash PIN lama. Jadi bila Anda mengganti PIN, langkah aman yang benar:

1. Hitung hash PIN baru: `echo -n "kontenops:PINBARU" | sha256sum`
2. Di Supabase SQL Editor, jalankan `select public.ganti_hash_tulis('<hash_baru>');`
   atau ganti manual semua policy `*_tulis` dan `*_ubah` (lihat `schema.sql`).
3. Muat ulang aplikasi dan buka kunci dengan PIN baru.

Kalau ingin keamanan sebenarnya: aktifkan Supabase Auth, buat policy `to authenticated`,
lalu hapus gerbang PIN. Pola sekarang adalah pengaman iseng, bukan autentikasi.

### Kalau koneksi gagal

Aplikasi tidak akan kosong. Ia memakai data lampiran (`app/src/data/seed.ts`) dan menampilkan
label **“Hubungkan database”** di header. Klik label itu untuk menempel ulang URL + anon key.

## 2. Vercel

| Hal | Nilai |
|---|---|
| Project | `manajemen-konten` (`prj_i1aval6INgqXhZDMhzkZCIZpGX26`), tim `fadil-labs` |
| Root directory | `app` |
| Framework / build / output | Vite · `npm run build` · `dist` |
| Env | `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY` (production + preview + development) |
| URL produksi | https://manajemen-konten-two.vercel.app |

### Cara deploy ulang

Auto-deploy dari GitHub **dimatikan** di project ini. Setiap perubahan kode harus
dideploy manual:

```bash
git push origin <branch>
```

lalu buat deployment production dari branch tersebut (lewat dashboard Vercel
*Deployments → Create*, atau connector Vercel).

Cara mengaktifkan auto-deploy: Vercel → Project → Settings → Git → nyalakan
*Production deployments* untuk branch `main`. Perlu diingat branch kerja sesi ini
adalah `arena/…`, bukan `main`, jadi auto-deploy butuh PR/merge dulu.

## 3. Skrip pemeriksaan cepat

```bash
cd app
npx tsc --noEmit        # tipe
npm run build           # build produksi (dist/)
npm run dev             # server lokal di :5173
```
