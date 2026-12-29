create type tipe_konten        as enum ('informasi', 'edukasi');

create table info_contents (
  id         uuid primary key default gen_random_uuid(),
  slug       varchar(120) not null unique,
  tipe       tipe_konten not null default 'informasi',
  judul      varchar(160) not null,
  isi        text not null,
  urutan     smallint not null default 0,
  published  boolean not null default false,
  updated_by uuid references profiles(id) on delete set null,
  updated_at timestamptz not null default now()
);

create index idx_info_tipe on info_contents(tipe, urutan) where published = true;

alter table info_contents       enable row level security;

create policy info_select_public on info_contents for select to anon, authenticated
  using (published = true);

create policy info_select_admin on info_contents for select to authenticated
    using(fn_is_pengelola());

create policy info_admin_all on info_contents for all to authenticated
  using (fn_is_pengelola()) with check (fn_is_pengelola());

create trigger trg_info_content_update before update on info_contents
    for each row execute function fn_set_updated_at();