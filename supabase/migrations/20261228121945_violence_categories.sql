create type hubungan_kejadian  as enum ('mengalami', 'menyaksikan', 'mengetahui');
create type status_laporan     as enum ('baru', 'ditinjau', 'diproses', 'selesai');

create table violence_categories (
  id         smallint primary key generated always as identity,
  nama       varchar(80) not null unique,
  deskripsi  text,
  aktif      boolean not null default true,
  created_at timestamptz not null default now()
);

alter table violence_categories   enable row level security;

create or replace function fn_is_verified()
returns boolean language sql stable security definer set search_path = public as $$
    select exists (
        select 1 from public.profiles
        where id = auth.uid() and status_verifikasi = 'terverifikasi'
    );
$$;

revoke all on function fn_is_verified() from public, anon; 

grant execute on function fn_is_verified() to authenticated;

create policy category_select on violence_categories for select
    to anon, authenticated
    using(aktif = true);

create policy category_admin_all on violence_categories for all
    to authenticated
    using(fn_is_pengelola()) with check (fn_is_pengelola());

insert into violence_categories (nama, deskripsi) values
  ('Kekerasan Fisik', 'Perbuatan yang mengakibatkan atau berpotensi mengakibatkan luka fisik.'),
  ('Kekerasan Psikis', 'Perbuatan non-fisik yang mengakibatkan penderitaan psikis.'),
  ('Perundungan', 'Perbuatan intimidasi berulang yang merendahkan dan menyakiti.'),
  ('Kekerasan Seksual', 'Perbuatan seksual yang tidak dikehendaki korban.'),
  ('Diskriminasi dan Intoleransi', 'Perbedaan perlakuan berdasarkan identitas atau latar belakang.'),
  ('Kebijakan yang Mengandung Kekerasan', 'Kebijakan yang berpotensi menimbulkan kekerasan.')
on conflict (nama) do nothing;