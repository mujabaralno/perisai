create extension if not exists "pgcrypto";

create type user_role          as enum ('mahasiswa', 'pengelola', 'satgas');
create type status_akun        as enum ('menunggu', 'terverifikasi', 'ditolak');

create table profiles (
  id                uuid primary key references auth.users(id) on delete cascade,
  nim               varchar(20) unique,
  full_name         varchar(120) not null,
  email             varchar(160) not null unique,
  role              user_role not null default 'mahasiswa',
  status_verifikasi status_akun not null default 'menunggu',
  verified_by       uuid references profiles(id) on delete set null,
  verified_at       timestamptz,
  created_at        timestamptz not null default now(),
  updated_at        timestamptz not null default now(),
  constraint chk_nim_mahasiswa check (role <> 'mahasiswa' or nim is not null)
);

create index idx_profiles_role   on profiles(role);
create index idx_profile_nim on profiles(nim) where role = 'mahasiswa';
create index idx_profiles_status on profiles(status_verifikasi);

create or replace function fn_handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, full_name, email, nim)
  values  (
    new.id,
    coalesce(new.raw_user_meta_data->>'full_name', 'Pengguna Baru'),
    new.email,
    nullif(new.raw_user_meta_data->>'nim', '')
  )
  on conflict (id) do nothing;
  return new;
end; $$;

create trigger trg_on_auth_user_created after insert on auth.users
  for each row execute function fn_handle_new_user();


