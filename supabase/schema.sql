-- ============================================================================
-- KontenOps — skema aplikasi (satu pengguna, tanpa auth)
-- Fokus: mencatat data TikTok Affiliate yang diinput manual + hasil riset.
-- Semua tabel memakai anon key (RLS permisif) karena aplikasi satu pengguna.
-- ============================================================================

-- ---------- MASTER: PRODUK (kandidat & produk yang dipantau) ----------
create table if not exists produk (
  id           text primary key,              -- k01..k17
  sku          text,
  nama         text not null,
  kategori     text,
  harga        numeric(14,2) not null default 0,
  komisi_pct   numeric(6,2)  not null default 0,
  pesaing      text check (pesaing in ('sedikit','sedang','banyak')),
  iklan        text check (iklan in ('rendah','sedang','tinggi')),
  terbukti     boolean not null default false,
  catatan      text,
  created_at   timestamptz not null default now()
);

-- ---------- INPUT HARIAN: reward ----------
create table if not exists reward_harian (
  tanggal      date primary key,
  reward       numeric(14,2) not null default 0,
  jenis_hari   text not null default 'biasa' check (jenis_hari in ('biasa','event')),
  sumber       text not null default 'tiktok_shop_kreator',
  input_mode   text not null default 'manual' check (input_mode in ('tempel','manual','ocr','csv')),
  catatan      text,
  created_at   timestamptz not null default now()
);
create index if not exists idx_reward_tgl on reward_harian(tanggal desc);

-- ---------- INPUT HARIAN: GMV per produk ----------
create table if not exists gmv_harian (
  id           bigserial primary key,
  tanggal      date not null,
  produk_id    text references produk(id) on delete set null,
  nama_mentah  text,
  gmv          numeric(14,2) not null default 0,
  unit         integer not null default 0,
  input_mode   text not null default 'tempel' check (input_mode in ('tempel','manual','ocr','csv')),
  created_at   timestamptz not null default now(),
  unique (tanggal, produk_id)
);
create index if not exists idx_gmv_tgl on gmv_harian(tanggal desc);

-- ---------- RISET: log verifikasi komisi ----------
create table if not exists verifikasi_produk (
  id            bigserial primary key,
  produk_id     text references produk(id) on delete cascade,
  komisi_aktual numeric(6,2),
  jumlah_pesaing integer,
  seller_iklan  boolean,
  catatan       text,
  dicek_pada    timestamptz not null default now()
);

-- ---------- PROMPT VIDEO (hasil studio) ----------
create table if not exists prompt_video (
  id           text primary key,
  produk_id    text references produk(id) on delete cascade,
  produk_nama  text,
  durasi       integer not null check (durasi in (10,15)),
  pilar        text,
  hook         text,
  tujuan       text,
  segmen       jsonb not null default '[]'::jsonb,
  prompt_ai    text,
  cta          text,
  created_at   timestamptz not null default now()
);

-- ---------- KONTEN (arsip + metrik) ----------
create table if not exists konten (
  id           bigserial primary key,
  judul        text not null,
  akun         text,
  produk_id    text references produk(id) on delete set null,
  suka         integer not null default 0,
  komentar     integer not null default 0,
  tayangan     integer,
  status       text default 'normal',
  tayang_pada  date,
  biaya_produksi numeric(14,2),
  created_at   timestamptz not null default now()
);
create index if not exists idx_konten_tayang on konten(tayang_pada desc);

-- ---------- ALIRAN PENDAPATAN (peta 10 kanal) ----------
create table if not exists aliran_pendapatan (
  id         bigserial primary key,
  nama       text not null unique,
  aktif      boolean not null default false,
  prioritas  text not null default 'nanti' check (prioritas in ('aktif','uji','nanti')),
  catatan    text,
  updated_at timestamptz not null default now()
);

-- ============================================================================
-- RLS: satu pengguna, anon key. Aktifkan RLS + izin penuh untuk anon
-- (bukan praktik untuk multi-user; sesuai keputusan "tanpa auth").
-- ============================================================================
do $$
declare t text;
begin
  foreach t in array array['produk','reward_harian','gmv_harian','verifikasi_produk','prompt_video','konten','aliran_pendapatan']
  loop
    execute format('alter table %I enable row level security', t);
    execute format('drop policy if exists %I on %I', t || '_anon_all', t);
    execute format('create policy %I on %I for all to anon using (true) with check (true)', t || '_anon_all', t);
    execute format('grant all on %I to anon', t);
  end loop;
end $$;

grant usage, select on all sequences in schema public to anon;

-- ============================================================================
-- VIEW: ringkasan reward
-- ============================================================================
create or replace view v_reward_ringkas as
select
  (select coalesce(sum(reward),0) from reward_harian where tanggal >= current_date - interval '30 days') as reward_30h,
  (select coalesce(sum(reward),0) from reward_harian where tanggal >= current_date - interval '7 days')  as reward_7h,
  (select coalesce(sum(reward),0) from reward_harian where tanggal >= current_date - interval '60 days') as reward_60h,
  (select count(*) from reward_harian where tanggal >= current_date - interval '30 days')                as hari_terisi,
  (select coalesce(avg(reward),0) from reward_harian
    where tanggal >= current_date - interval '30 days' and jenis_hari = 'biasa')                        as rata_biasa,
  (select coalesce(sum(reward),0) from reward_harian
    where tanggal >= current_date - interval '30 days' and jenis_hari = 'event')                        as total_event;

-- ============================================================================
-- VIEW: tayangan vs pendapatan
-- ============================================================================
create or replace view v_tayangan_vs_gmv as
with tay as (
  select produk_id, sum(coalesce(tayangan,0)) as tayangan
  from konten group by 1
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
       case when coalesce(j.gmv,0) > 0 then round(coalesce(j.gmv,0) / nullif(coalesce(t.tayangan,0),0) * 1000) end as gmv_per_1000,
       case
         when coalesce(t.tayangan,0) > 50000 and coalesce(j.gmv,0) = 0 then 'kebocoran'
         when coalesce(j.gmv,0) >= 1700000                              then 'perbesar'
         when coalesce(j.gmv,0) = 0 and coalesce(t.tayangan,0) = 0       then 'pensiun'
         else 'normal'
       end as kuadran
from produk p
left join tay  t on t.produk_id = p.id
left join jual j on j.produk_id = p.id;

-- ============================================================================
-- VIEW: kelengkapan input (jujur soal hari kosong)
-- ============================================================================
create or replace view v_kelengkapan as
with hari as (
  select generate_series(current_date - interval '29 days', current_date, interval '1 day')::date as t
)
select count(*) as periode,
       count(r.tanggal) as terisi,
       round(100.0 * count(r.tanggal) / count(*), 1) as pct,
       max(r.tanggal) as terakhir
from hari h left join reward_harian r on r.tanggal = h.t;
