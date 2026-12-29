create type prioritas_laporan as enum ('tinggi', 'sedang', 'rendah');

-- ---------- LAPORAN ----------
create table reports (
  id                    uuid primary key default gen_random_uuid(),
  kode_laporan          varchar(20) not null unique,
  pelapor_id            uuid not null references profiles(id) on delete restrict,
  kategori_id           smallint not null references violence_categories(id),
  hubungan              hubungan_kejadian not null,
  kronologi_enc         text not null,
  tanggal_kejadian      date,
  waktu_kejadian        varchar(60),
  lokasi_enc            text,
  pihak_terlibat_enc    text,
  saksi_enc             text,
  kontak_alternatif_enc text,
  status                status_laporan not null default 'baru',
  prioritas             prioritas_laporan not null default 'sedang',
  petugas_id            uuid references profiles(id) on delete set null,
  created_at            timestamptz not null default now(),
  updated_at            timestamptz not null default now()
);

create index idx_reports_pelapor on reports(pelapor_id);
create index idx_reports_kategori on reports(kategori_id);
create index idx_reports_status  on reports(status);
create index idx_reports_petugas on reports(petugas_id);
create index idx_reports_created on reports(created_at desc);

create sequence report_code_seq;

create or replace function fn_buat_kode_laporan()
returns text language plpgsql set search_path = '' as $$
declare
    n bigint := nextval('public.report_code_seq');
begin
    return 'PRS-' || to_char(now() at time zone 'Asia/Jakarta', 'YYYY')
        || '-' || lpad(n::text, greatest(4, length(n::text)), '0');
end;
$$;


create or replace function fn_isi_kode_laporan()
returns trigger language plpgsql security definer set search_path = '' as $$
begin
    if new.kode_laporan is null then
        new.kode_laporan := public.fn_buat_kode_laporan();
    end if;
    return new;
end;
$$;

revoke execute on function fn_buat_kode_laporan() from public, anon, authenticated;

create trigger trg_reports_kode before insert on reports
    for each row execute function fn_isi_kode_laporan();


create or replace function fn_is_report_owner(rid uuid)
returns boolean language sql security definer stable set search_path = '' as $$
    select exists (
        select 1 from public.reports
        where id = rid and pelapor_id = auth.uid()
    );
$$;

revoke execute on function fn_is_report_owner(uuid) from public, anon;
grant execute on function fn_is_report_owner(uuid) to authenticated;

create trigger trg_reports_updated before update on reports
    for each row execute function fn_set_updated_at();

alter table reports         enable row level security;

create policy reports_select on reports for select to authenticated
    using(fn_is_pengelola() or (pelapor_id = auth.uid() and fn_is_verified()));

create policy reports_insert on reports for insert to authenticated
    with check (pelapor_id = auth.uid() and fn_is_verified());

create policy reports_admin_update on reports for update to authenticated
    using (fn_is_pengelola()) with check (fn_is_pengelola());


