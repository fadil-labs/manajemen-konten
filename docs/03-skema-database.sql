-- ============================================================
-- KontenOps — skema awal (PostgreSQL / Supabase)
-- Prinsip: 1 baris = 1 entitas, tanpa kolom gabungan, siap untuk analitik.
-- ============================================================

create extension if not exists "pgcrypto";

-- ---------- ENUM ----------
do $$ begin
  create type platform_t   as enum ('tiktok','shopee','tokopedia','instagram','youtube','lazada','lainnya');
  create type akun_status  as enum ('aktif','limit','baru','nonaktif');
  create type produk_status as enum ('aktif','unggulan','pensiun');
  create type konten_status as enum ('draft','produksi','review','siap','tayang','arsip');
  create type konten_format as enum ('vt','foto','carousel','live','artikel');
  create type pilar_t      as enum ('problem_solusi','perbandingan','demo','promo','testimoni','edukasi');
  create type role_t       as enum ('owner','admin','kreator','analis','finance');
exception when duplicate_object then null; end $$;

-- ---------- MASTER: BRAND ----------
create table if not exists brand (
  id          uuid primary key default gen_random_uuid(),
  nama        text not null unique,
  kategori    text,                          -- elektronik, furniture, home-appliance, kecantikan, dll
  catatan     text,
  created_at  timestamptz not null default now()
);

-- ---------- MASTER: AKUN ----------
create table if not exists akun (
  id            uuid primary key default gen_random_uuid(),
  username      text not null,
  platform      platform_t not null,
  status        akun_status not null default 'aktif',
  follower      integer check (follower >= 0),
  pic           text,
  mulai_aktif   date,
  catatan       text,
  created_at    timestamptz not null default now(),
  unique (platform, username)
);

-- relasi akun <-> brand (many to many; sebelumnya 3 kolom longgar di 'AKUN FLOW')
create table if not exists akun_brand (
  akun_id  uuid not null references akun(id) on delete cascade,
  brand_id uuid not null references brand(id) on delete cascade,
  primary key (akun_id, brand_id)
);

-- ---------- MASTER: PRODUK ----------
create table if not exists produk (
  id             uuid primary key default gen_random_uuid(),
  sku            text not null unique,       -- SKU internal kita
  nama           text not null,              -- nama kanonik (bukan judul konten)
  brand_id       uuid references brand(id) on delete set null,
  kategori       text,
  harga          numeric(14,2),
  hpp            numeric(14,2),
  status         produk_status not null default 'aktif',
  catatan        text,
  created_at     timestamptz not null default now()
);
create index if not exists idx_produk_brand on produk(brand_id);

-- ID marketplace per kanal (dulu menempel di judul konten)
create table if not exists produk_kanal (
  id              uuid primary key default gen_random_uuid(),
  produk_id       uuid not null references produk(id) on delete cascade,
  platform        platform_t not null,
  external_id     text not null,
  url             text,
  harga_kanal     numeric(14,2),
  stok            integer,
  unique (platform, external_id)
);
create index if not exists idx_produk_kanal_produk on produk_kanal(produk_id);

-- ---------- TIM & ROLE ----------
create table if not exists profil (
  id          uuid primary key references auth.users(id) on delete cascade,
  nama        text not null,
  role        role_t not null default 'kreator',
  aktif       boolean not null default true,
  created_at  timestamptz not null default now()
);

-- ---------- INTI: KONTEN (1 baris = 1 konten) ----------
create table if not exists konten (
  id             uuid primary key default gen_random_uuid(),
  judul          text not null,
  akun_id        uuid not null references akun(id) on delete restrict,
  produk_id      uuid references produk(id) on delete set null,
  format         konten_format not null default 'vt',
  pilar          pilar_t,
  angle          text,                       -- sudut pandang/pembeda antar-akun
  hook           text,                       -- 3 detik pertama
  cta            text,
  caption        text,
  link           text,
  thumbnail_url  text,
  slot_jam       time,                       -- jam tayang rencana
  tayang_pada    timestamptz,                -- realisasi
  status         konten_status not null default 'draft',
  pic_id         uuid references profil(id) on delete set null,
  induk_id       uuid references konten(id) on delete set null, -- turunan dari konten pemenang
  created_at     timestamptz not null default now(),
  updated_at     timestamptz not null default now()
);
create index if not exists idx_konten_akun    on konten(akun_id, tayang_pada desc);
create index if not exists idx_konten_produk  on konten(produk_id, tayang_pada desc);
create index if not exists idx_konten_status  on konten(status);
create index if not exists idx_konten_induk   on konten(induk_id);

-- ---------- METRIK KONTEN (snapshot per umur konten) ----------
create table if not exists konten_metrik (
  id            bigserial primary key,
  konten_id     uuid not null references konten(id) on delete cascade,
  diambil_pada  timestamptz not null default now(),
  umur_hari     integer not null check (umur_hari >= 0),   -- 1,3,7,30,60
  tayangan      integer not null default 0,
  jangkauan     integer not null default 0,
  suka          integer not null default 0,
  komentar      integer not null default 0,
  simpan        integer not null default 0,
  share         integer not null default 0,
  klik_produk   integer not null default 0,
  tambah_keranjang integer not null default 0,
  chat          integer not null default 0,
  unique (konten_id, umur_hari)
);
create index if not exists idx_metrik_konten on konten_metrik(konten_id);

-- ---------- PENJUALAN ----------
create table if not exists pesanan (
  id            uuid primary key default gen_random_uuid(),
  platform      platform_t not null,
  external_id   text not null,
  waktu         timestamptz not null,
  akun_id       uuid references akun(id) on delete set null,
  status        text,                        -- selesai, batal, retur
  omzet         numeric(14,2) not null default 0,
  created_at    timestamptz not null default now(),
  unique (platform, external_id)
);

create table if not exists pesanan_item (
  id          bigserial primary key,
  pesanan_id  uuid not null references pesanan(id) on delete cascade,
  produk_id   uuid references produk(id) on delete set null,
  qty         integer not null default 1,
  harga       numeric(14,2) not null default 0,
  subtotal    numeric(14,2) generated always as (qty * harga) stored
);
create index if not exists idx_item_pesanan on pesanan_item(pesanan_id);
create index if not exists idx_item_produk  on pesanan_item(produk_id);

-- atribusi konten -> order (bisa >1 kandidat; simpan skor & metode)
create table if not exists atribusi (
  id          bigserial primary key,
  pesanan_id  uuid not null references pesanan(id) on delete cascade,
  konten_id   uuid not null references konten(id) on delete cascade,
  metode      text not null default 'last_touch_sku',  -- last_touch_sku | view_through
  skor        numeric(5,4) not null default 1,
  omzet_terkait numeric(14,2) not null default 0,
  unique (pesanan_id, konten_id, metode)
);

-- ---------- RISET & REKOMENDASI ----------
create table if not exists rekomendasi (
  id           bigserial primary key,
  tanggal      date not null default current_date,
  tipe         text not null,     -- perbanyak | turunkan | buat_ulang_angle | rotasi_akun | jam_tayang | pensiun_sku
  konten_id    uuid references konten(id) on delete cascade,
  produk_id    uuid references produk(id) on delete cascade,
  akun_id      uuid references akun(id) on delete cascade,
  alasan       text not null,
  dampak_estimasi text,
  prioritas    smallint not null default 3 check (prioritas between 1 and 5),
  status       text not null default 'baru', -- baru | dikerjakan | selesai | ditolak
  created_at   timestamptz not null default now()
);
create index if not exists idx_rekom_tanggal on rekomendasi(tanggal desc, status);

create table if not exists hook_bank (
  id         bigserial primary key,
  teks       text not null,
  pilar      pilar_t,
  sumber_konten_id uuid references konten(id) on delete set null,
  menang     boolean not null default false,
  created_at timestamptz not null default now()
);

-- ---------- TARGET & PENGATURAN ----------
create table if not exists target (
  id        bigserial primary key,
  periode   date not null,          -- awal bulan
  akun_id   uuid references akun(id) on delete cascade,
  jenis     text not null,          -- konten | tayangan | omzet
  nilai     numeric(14,2) not null,
  unique (periode, akun_id, jenis)
);

create table if not exists pengaturan (
  key   text primary key,
  value jsonb not null
);

-- ---------- AUDIT ----------
create table if not exists audit_log (
  id         bigserial primary key,
  tabel      text not null,
  record_id  text not null,
  aksi       text not null,
  oleh       uuid references profil(id),
  sebelum    jsonb,
  sesudah    jsonb,
  waktu      timestamptz not null default now()
);

-- ============================================================
-- VIEW: skor konten (dasar mesin rekomendasi)
-- Dibandingkan dengan median akun+format pada periode yang sama.
-- ============================================================
create or replace view v_konten_skor as
with dasar as (
  select k.id,
         k.judul,
         k.akun_id,
         k.produk_id,
         k.format,
         k.pilar,
         k.tayang_pada,
         m.tayangan,
         m.suka,
         m.komentar,
         m.simpan,
         m.share,
         m.klik_produk,
         m.tambah_keranjang,
         case when m.tayangan > 0
              then (m.suka + m.komentar*3 + m.simpan*4 + m.share*3)::numeric / m.tayangan
              else 0 end as engagement_rate,
         case when m.tayangan > 0
              then (m.klik_produk + m.tambah_keranjang*2)::numeric / m.tayangan
              else 0 end as intent_rate
  from konten k
  left join konten_metrik m on m.konten_id = k.id and m.umur_hari = 7
  where k.status = 'tayang'
),
median_akun as (
  select akun_id, format,
         percentile_cont(0.5) within group (order by tayangan)      as med_tayangan,
         percentile_cont(0.5) within group (order by engagement_rate) as med_engagement,
         percentile_cont(0.5) within group (order by intent_rate)     as med_intent
  from dasar group by akun_id, format
)
select d.*,
       round(100 * least(1.5, coalesce(d.tayangan::numeric / nullif(ma.med_tayangan,0), 0)) / 1.5, 1) as skor_reach,
       round(100 * least(1.5, coalesce(d.engagement_rate / nullif(ma.med_engagement,0), 0)) / 1.5, 1) as skor_engagement,
       round(100 * least(1.5, coalesce(d.intent_rate / nullif(ma.med_intent,0), 0)) / 1.5, 1) as skor_intent
from dasar d
left join median_akun ma on ma.akun_id = d.akun_id and ma.format = d.format;

-- ============================================================
-- VIEW: konsentrasi SKU (alert "82% tayangan dari 1 SKU")
-- ============================================================
create or replace view v_konsentrasi_sku as
with per_sku as (
  select coalesce(p.sku,'(tanpa sku)') as sku,
         sum(m.tayangan) as total_tayangan
  from konten k
  join konten_metrik m on m.konten_id = k.id and m.umur_hari = 28
  left join produk p on p.id = k.produk_id
  group by 1
)
select sku,
       total_tayangan,
       round(100 * total_tayangan / nullif(sum(total_tayangan) over (), 0), 2) as pct
from per_sku
order by total_tayangan desc;

-- ============================================================
-- VIEW: heatmap jam tayang
-- ============================================================
create or replace view v_jam_tayang as
select extract(isodow from k.tayang_pada) as hari,
       extract(hour from k.tayang_pada)     as jam,
       count(*)                             as jumlah_konten,
       round(avg(m.tayangan))               as rata_tayangan,
       round(avg(case when m.tayangan > 0
                      then m.suka::numeric / m.tayangan * 100 end), 2) as rata_er_pct
from konten k
join konten_metrik m on m.konten_id = k.id and m.umur_hari = 7
where k.status = 'tayang' and k.tayang_pada is not null
group by 1,2
order by rata_tayangan desc;

-- ============================================================
-- RLS dasar (aktifkan setelah auth siap)
-- ============================================================
-- alter table konten enable row level security;
-- create policy konten_baca on konten for select using (auth.role() = 'authenticated');
-- create policy konten_tulis on konten for all using (
--   exists (select 1 from profil p where p.id = auth.uid() and p.role in ('owner','admin'))
-- );
