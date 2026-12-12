# Supabase — KontenOps

Project: **kontenops** (`wkopssdnfxfyageyktqq`, region `ap-southeast-1`, org `fadil-labs`).

## Isi database

| Tabel | Isi |
|---|---|
| `produk` | 19 produk (k01–k19) + brand, tayangan 30 hari, biaya produksi |
| `reward_harian` | 30 hari reward (12 Nov – 11 Des 2026), total **Rp 1.566.264** |
| `gmv_harian` | GMV 12 Des 2026 per produk, total **Rp 10.772.800** |
| `konten` | 10 konten teratas (arsip) |
| `aliran_pendapatan` | 10 kanal, 1 aktif |
| `prompt_video` | skema siap; prompt bawaan hidup di `app/src/data/prompts*.ts` |
| `verifikasi_produk` | log cek komisi/pesaing/iklan |

View: `v_reward_ringkas`, `v_tayangan_vs_gmv`.

## Keamanan

Aplikasi satu pengguna → **tanpa login**. RLS aktif dan semua tabel punya policy `anon`
(`for all using (true) with check (true)`). Artinya siapa pun yang punya URL + anon key
boleh membaca **dan menulis**. Kunci anon memang publik, tapi jangan pakai pola ini untuk
aplikasi multi-pengguna. Kalau nanti perlu dikunci, aktifkan Supabase Auth dan ganti policy
menjadi `to authenticated`.

## Menghubungkan aplikasi

1. Deploy: env `VITE_SUPABASE_URL` + `VITE_SUPABASE_ANON_KEY` sudah dipasang di Vercel.
2. Lokal: nilai fallback ada di `app/vite.config.ts`; bisa ditimpa lewat `.env.local`:
   ```
   VITE_SUPABASE_URL=https://wkopssdnfxfyageyktqq.supabase.co
   VITE_SUPABASE_ANON_KEY=<anon key>
   ```
3. Tanpa env sama sekali: aplikasi tetap jalan memakai data lampiran (`app/src/data/seed.ts`)
   dan tombol **Belum tersambung** di halaman Input Data membuka dialog untuk menempel kredensial.

## Menjalankan ulang skema

Jalankan `schema.sql` di SQL Editor Supabase, lalu isi data awal dengan seed yang ada di
`app/src/data/seed.ts` (sumber angka: lampiran planner + tangkapan Analitik Reward).
