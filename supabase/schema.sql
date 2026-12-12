-- ============================================================================
-- KontenOps — skema yang BENAR-BENAR terpasang di project Supabase
-- Project : kontenops (wkopssdnfxfyageyktqq), region ap-southeast-1, org fadil-labs
-- Satu pengguna, tanpa login.
--
-- Keamanan:
--   * SELECT terbuka untuk role anon (halaman bisa dibaca siapa pun yang punya URL).
--   * INSERT/UPDATE hanya lolos bila header `x-tulis` sama dengan hash PIN.
--     Hash itu adalah SHA-256 dari "kontenops:1234" (PIN awal). Ganti lewat
--     menu "Ganti PIN" di aplikasi — hash di aplikasi berubah, tapi policy di
--     sini TIDAK otomatis ikut. Untuk mengganti PIN, jalankan blok di bagian
--     bawah (lihat catatan) atau sediakan kolom hash di tabel pengaturan.
--
-- Catatan jujur: ini pengaman iseng, bukan autentikasi. Untuk keamanan
-- sungguhan pakai Supabase Auth + policy `to authenticated`.
-- ============================================================================

-- ---------------------------------------------------------------- PRODUK
create table if not exists produk (
  id              text primary key,                    -- k01..k19
  sku             text,
  nama            text not null,
  kategori        text,
  brand           text,
  harga           numeric(14,2) not null default 0,
  komisi_pct      numeric(6,2)  not null default 0,
  pesaing         text check (pesaing in ('sedikit','sedang','banyak')),
  iklan           text check (iklan in ('rendah','sedang','tinggi')),
  tayangan_30h    integer       not null default 0,
  biaya_produksi  numeric(14,2) not null default 0,
  terbukti        boolean       not null default false,
  catatan         text,
  created_at      timestamptz   not null default now()
);

-- ------------------------------------------------------------ REWARD HARIAN
create table if not exists reward_harian (
  tanggal    date primary key,
  reward     numeric(14,2) not null default 0,
  jenis_hari text not null default 'biasa' check (jenis_hari in ('biasa','event')),
  sumber     text not null default 'tiktok_shop_kreator',
  input_mode text not null default 'manual' check (input_mode in ('tempel','manual','ocr','csv')),
  catatan    text,
  created_at timestamptz not null default now()
);

-- ------------------------------------------------------------ GMV PER PRODUK
create table if not exists gmv_harian (
  id          bigserial primary key,
  tanggal     date not null,
  produk_id   text references produk(id) on delete set null,
  nama_mentah text,
  gmv         numeric(14,2) not null default 0,
  unit        integer not null default 0,
  input_mode  text not null default 'tempel' check (input_mode in ('tempel','manual','ocr','csv')),
  created_at  timestamptz not null default now(),
  unique (tanggal, produk_id)
);

-- --------------------------------------------------------------- VERIFIKASI
create table if not exists verifikasi_produk (
  id             bigserial primary key,
  produk_id      text references produk(id) on delete cascade,
  komisi_aktual  numeric(6,2),
  jumlah_pesaing integer,
  seller_iklan   boolean,
  catatan        text,
  dicek_pada     timestamptz not null default now()
);

-- ------------------------------------------------------------- KATALOG OCR
-- Riwayat tarif yang terbaca dari screenshot "Produk show".
-- Ini BUKAN GMV: isinya harga jual + estimasi komisi yang terlihat di layar.
-- produk_id ditautkan bila nama hasil OCR cocok dengan produk di atas.
create table if not exists katalog_ocr (
  id          bigserial primary key,
  nama        text not null,
  harga       numeric(14,2) not null default 0,
  komisi      numeric(14,2) not null default 0,
  produk_id   text references produk(id) on delete set null,
  sku         text,
  tarif_pct   numeric(6,2),
  yakin       integer,
  sumber      text not null default 'ocr-screenshot',
  dicek_pada  timestamptz not null default now()
);
create index if not exists katalog_ocr_dicek on katalog_ocr (dicek_pada desc);

-- ------------------------------------------------------------ PROMPT VIDEO
-- Disimpan untuk ekspor/backup. Prompt bawaan aplikasi hidup di
-- app/src/data/prompts.ts + promptsTambahan.ts (21 prompt, 17 produk).
create table if not exists prompt_video (
  id          text primary key,
  produk_id   text references produk(id) on delete cascade,
  produk_nama text,
  durasi      integer not null check (durasi in (10,15)),
  pilar       text,
  hook        text,
  tujuan      text,
  segmen      jsonb not null default '[]'::jsonb,
  prompt_ai   text,
  cta         text,
  created_at  timestamptz not null default now()
);

-- ------------------------------------------------------------------- KONTEN
create table if not exists konten (
  id              bigserial primary key,
  judul           text not null,
  akun            text,
  produk_id       text references produk(id) on delete set null,
  suka            integer not null default 0,
  komentar        integer not null default 0,
  tayangan        integer,
  status          text default 'normal',
  tayang_pada     date,
  biaya_produksi  numeric(14,2),
  created_at      timestamptz not null default now()
);

-- -------------------------------------------------------- ALIRAN PENDAPATAN
create table if not exists aliran_pendapatan (
  id         bigserial primary key,
  nama       text not null unique,
  aktif      boolean not null default false,
  prioritas  text not null default 'nanti' check (prioritas in ('aktif','uji','nanti')),
  catatan    text,
  updated_at timestamptz not null default now()
);

create index if not exists idx_reward_tgl  on reward_harian(tanggal desc);
create index if not exists idx_gmv_tgl     on gmv_harian(tanggal desc);
create index if not exists idx_konten_urut on konten(tayang_pada desc);

-- ============================================================================
-- RLS
-- ============================================================================
alter table produk              enable row level security;
alter table reward_harian       enable row level security;
alter table gmv_harian          enable row level security;
alter table verifikasi_produk   enable row level security;
alter table katalog_ocr         enable row level security;
alter table prompt_video        enable row level security;
alter table konten              enable row level security;
alter table aliran_pendapatan   enable row level security;

grant select, insert, update on
  produk, reward_harian, gmv_harian, verifikasi_produk,
  prompt_video, konten, aliran_pendapatan
to anon;
grant select, insert on katalog_ocr to anon;
grant usage, select on all sequences in schema public to anon;

-- Hash PIN awal ("1234"). Ganti nilai ini di SEMUA policy bila PIN berubah.
--   hash PIN baru: echo -n "kontenops:PINBARU" | sha256sum

-- ---------- baca ----------
drop policy if exists produk_baca  on produk;
drop policy if exists reward_baca  on reward_harian;
drop policy if exists gmv_baca     on gmv_harian;
drop policy if exists verif_baca   on verifikasi_produk;
drop policy if exists prompt_baca  on prompt_video;
drop policy if exists konten_baca  on konten;
drop policy if exists aliran_baca  on aliran_pendapatan;
drop policy if exists katalog_ocr_baca on katalog_ocr;

create policy produk_baca on produk            for select to anon using (true);
create policy reward_baca on reward_harian     for select to anon using (true);
create policy gmv_baca    on gmv_harian        for select to anon using (true);
create policy verif_baca  on verifikasi_produk for select to anon using (true);
create policy prompt_baca on prompt_video      for select to anon using (true);
create policy konten_baca on konten            for select to anon using (true);
create policy aliran_baca on aliran_pendapatan for select to anon using (true);
create policy katalog_ocr_baca on katalog_ocr         for select to anon using (true);

-- ---------- tulis (wajib header x-tulis) ----------
drop policy if exists produk_tulis on produk;
drop policy if exists produk_ubah  on produk;
drop policy if exists reward_tulis on reward_harian;
drop policy if exists reward_ubah  on reward_harian;
drop policy if exists gmv_tulis    on gmv_harian;
drop policy if exists gmv_ubah     on gmv_harian;
drop policy if exists aliran_tulis on aliran_pendapatan;
drop policy if exists aliran_ubah  on aliran_pendapatan;
drop policy if exists konten_tulis on konten;
drop policy if exists verif_tulis  on verifikasi_produk;
drop policy if exists prompt_tulis on prompt_video;
drop policy if exists katalog_ocr_tulis on katalog_ocr;

create policy produk_tulis on produk for insert to anon
  with check (coalesce(current_setting('request.headers', true)::json ->> 'x-tulis', '') = '03ac674216f3e15c761ee1a5e255f067953623c8b388b4459e13f978d7c846f4');
create policy produk_ubah  on produk for update to anon
  using (coalesce(current_setting('request.headers', true)::json ->> 'x-tulis', '') = '03ac674216f3e15c761ee1a5e255f067953623c8b388b4459e13f978d7c846f4');

create policy reward_tulis on reward_harian for insert to anon
  with check (coalesce(current_setting('request.headers', true)::json ->> 'x-tulis', '') = '03ac674216f3e15c761ee1a5e255f067953623c8b388b4459e13f978d7c846f4');
create policy reward_ubah  on reward_harian for update to anon
  using (coalesce(current_setting('request.headers', true)::json ->> 'x-tulis', '') = '03ac674216f3e15c761ee1a5e255f067953623c8b388b4459e13f978d7c846f4');

create policy gmv_tulis on gmv_harian for insert to anon
  with check (coalesce(current_setting('request.headers', true)::json ->> 'x-tulis', '') = '03ac674216f3e15c761ee1a5e255f067953623c8b388b4459e13f978d7c846f4');
create policy gmv_ubah  on gmv_harian for update to anon
  using (coalesce(current_setting('request.headers', true)::json ->> 'x-tulis', '') = '03ac674216f3e15c761ee1a5e255f067953623c8b388b4459e13f978d7c846f4');

create policy aliran_tulis on aliran_pendapatan for insert to anon
  with check (coalesce(current_setting('request.headers', true)::json ->> 'x-tulis', '') = '03ac674216f3e15c761ee1a5e255f067953623c8b388b4459e13f978d7c846f4');
create policy aliran_ubah  on aliran_pendapatan for update to anon
  using (coalesce(current_setting('request.headers', true)::json ->> 'x-tulis', '') = '03ac674216f3e15c761ee1a5e255f067953623c8b388b4459e13f978d7c846f4');

create policy konten_tulis on konten for insert to anon
  with check (coalesce(current_setting('request.headers', true)::json ->> 'x-tulis', '') = '03ac674216f3e15c761ee1a5e255f067953623c8b388b4459e13f978d7c846f4');
create policy verif_tulis on verifikasi_produk for insert to anon
  with check (coalesce(current_setting('request.headers', true)::json ->> 'x-tulis', '') = '03ac674216f3e15c761ee1a5e255f067953623c8b388b4459e13f978d7c846f4');
create policy prompt_tulis on prompt_video for insert to anon
  with check (coalesce(current_setting('request.headers', true)::json ->> 'x-tulis', '') = '03ac674216f3e15c761ee1a5e255f067953623c8b388b4459e13f978d7c846f4');
create policy katalog_ocr_tulis on katalog_ocr for insert to anon
  with check (coalesce(current_setting('request.headers', true)::json ->> 'x-tulis', '') = '03ac674216f3e15c761ee1a5e255f067953623c8b388b4459e13f978d7c846f4');

-- ============================================================================
-- ALUR PRODUK (migrasi produk_alur_pipeline)
-- Menyimpan bukti per produk: link afiliasi, harga & komisi riil dari layar,
-- dan tahap pipeline. Tanpa baris di sini, produk tetap "peluang" saja.
-- ============================================================================
create table if not exists produk_alur (
  kunci           text primary key,          -- r01..r18 (kunci riset)
  tahap           text not null default 'peluang'
                  check (tahap in ('peluang','dicek','dikatalogkan','siap','tayang')),
  link_produk     text,
  harga_riil      numeric,
  komisi_riil     numeric,
  komisi_pct_riil numeric,
  jumlah_pesaing  integer,
  seller_iklan    boolean,
  catatan         text,
  dicek_pada      timestamptz,
  updated_at      timestamptz not null default now()
);

create index if not exists idx_produk_alur_tahap on produk_alur (tahap);

-- setiap update menyegarkan updated_at, tanpa perlu diisi aplikasi
create or replace function public.tandai_ubah_alur()
returns trigger language plpgsql as $$
begin
  new.updated_at := now();
  return new;
end;
$$;

drop trigger if exists trg_produk_alur_ubah on produk_alur;
create trigger trg_produk_alur_ubah
  before update on produk_alur
  for each row execute function public.tandai_ubah_alur();

alter table produk_alur enable row level security;

drop policy if exists produk_alur_baca on produk_alur;
create policy produk_alur_baca on produk_alur for select to anon using (true);
drop policy if exists produk_alur_tulis on produk_alur;
create policy produk_alur_tulis on produk_alur for insert to anon
  with check (coalesce(current_setting('request.headers', true)::json ->> 'x-tulis', '') = '03ac674216f3e15c761ee1a5e255f067953623c8b388b4459e13f978d7c846f4');
drop policy if exists produk_alur_ubah on produk_alur;
create policy produk_alur_ubah on produk_alur for update to anon
  using (coalesce(current_setting('request.headers', true)::json ->> 'x-tulis', '') = '03ac674216f3e15c761ee1a5e255f067953623c8b388b4459e13f978d7c846f4');

grant select on produk_alur to anon;

-- ============================================================================
;
-- GANTI PIN: satu panggilan, semua policy ikut berubah
--   echo -n "kontenops:PINBARU" | sha256sum
--   select public.ganti_hash_tulis('<hash 64 karakter>');
-- ============================================================================
create or replace function public.ganti_hash_tulis(hash_baru text)
returns void
language plpgsql
security definer
set search_path = public
as $$
declare
  tabel text;
begin
  if hash_baru is null or hash_baru !~ '^[0-9a-f]{64}$' then
    raise exception 'Hash harus 64 karakter heksadesimal (SHA-256).';
  end if;

  foreach tabel in array array[
    'produk','reward_harian','gmv_harian','aliran_pendapatan',
    'konten','verifikasi_produk','prompt_video','katalog_ocr','produk_alur'
  ]
  loop
    execute format(
      'drop policy if exists %I on %I', tabel || '_tulis', tabel
    );
    execute format(
      'drop policy if exists %I on %I', tabel || '_ubah', tabel
    );
    execute format(
      'create policy %I on %I for insert to anon with check (
         coalesce(current_setting(''request.headers'', true)::json ->> ''x-tulis'', '''') = %L)',
      tabel || '_tulis', tabel, hash_baru
    );
    execute format(
      'create policy %I on %I for update to anon using (
         coalesce(current_setting(''request.headers'', true)::json ->> ''x-tulis'', '''') = %L)',
      tabel || '_ubah', tabel, hash_baru
    );
  end loop;
end;
$$;

revoke all on function public.ganti_hash_tulis(text) from public;
revoke all on function public.ganti_hash_tulis(text) from anon;
revoke all on function public.ganti_hash_tulis(text) from authenticated;

-- ============================================================================
-- VIEW
-- ============================================================================
create or replace view v_reward_ringkas as
select
  (select coalesce(sum(reward),0) from reward_harian where tanggal >= current_date - interval '30 days') as reward_30h,
  (select coalesce(sum(reward),0) from reward_harian where tanggal >= current_date - interval '7 days')  as reward_7h,
  (select count(*) from reward_harian where tanggal >= current_date - interval '30 days')                as hari_terisi,
  (select coalesce(sum(reward),0) from reward_harian
     where tanggal >= current_date - interval '30 days' and jenis_hari = 'event')                        as total_event,
  (select coalesce(avg(reward),0) from reward_harian
     where tanggal >= current_date - interval '30 days' and jenis_hari = 'biasa')                        as rata_biasa;

create or replace view v_tayangan_vs_gmv as
with tay as (
  select produk_id, sum(coalesce(tayangan,0)) as tayangan from konten group by 1
),
jual as (
  select produk_id, sum(gmv) as gmv, sum(unit) as unit
  from gmv_harian where tanggal >= current_date - interval '30 days'
  group by 1
)
select p.id, p.sku, p.nama, p.kategori,
       coalesce(t.tayangan,0) as tayangan,
       coalesce(j.gmv,0)      as gmv,
       coalesce(j.unit,0)     as unit,
       case when coalesce(j.gmv,0) > 0
            then round(coalesce(j.gmv,0) / nullif(coalesce(t.tayangan,0),0) * 1000) end as gmv_per_1000,
       case
         when coalesce(t.tayangan,0) > 50000 and coalesce(j.gmv,0) = 0 then 'kebocoran'
         when coalesce(j.gmv,0) >= 1700000                             then 'perbesar'
         when coalesce(j.gmv,0) = 0 and coalesce(t.tayangan,0) = 0      then 'pensiun'
         else 'normal'
       end as kuadran
from produk p
left join tay  t on t.produk_id = p.id
left join jual j on j.produk_id = p.id;

grant select on v_reward_ringkas, v_tayangan_vs_gmv to anon;
