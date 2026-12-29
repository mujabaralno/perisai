create table report_status_history (
  id          uuid primary key default gen_random_uuid(),
  report_id   uuid not null references reports(id) on delete cascade,
  status_lama status_laporan,
  status_baru status_laporan not null,
  changed_by  uuid not null references profiles(id),
  catatan_enc text,
  created_at  timestamptz not null default now()
);

create index idx_history_report on report_status_history(report_id, created_at);

alter table report_status_history       enable row level security;

create policy history_select on report_status_history for select to authenticated
    using (
        fn_is_pengelola() or (fn_is_report_owner(report_id) and fn_is_verified())
    );


create or replace function fn_catat_riwayat_status()
returns trigger language plpgsql security definer set search_path = '' as $$
declare 
    lama public.status_laporan;
begin
    if tg_op = 'UPDATE' then
        lama := old.status;
    end if;

    insert into public.report_status_history
    (report_id, status_lama, status_baru, changed_by)
    values
    (new.id, lama, new.status, auth.uid());

    return new;
end;
$$;

revoke execute on function fn_catat_riwayat_status() from public, anon, authenticated;

create trigger trg_report_riwayat_insert
    after insert on reports
    for each row execute function fn_catat_riwayat_status();

create trigger trg_report_riwayat_update
    after update of status on reports
    for each row
    when(old.status is distinct from new.status)
    execute function fn_catat_riwayat_status();


