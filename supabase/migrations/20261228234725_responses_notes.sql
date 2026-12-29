create table internal_notes (
  id          uuid primary key default gen_random_uuid(),
  report_id   uuid not null references reports(id) on delete cascade,
  author_id   uuid not null references profiles(id),
  catatan_enc text not null,
  created_at  timestamptz not null default now()
);

create index idx_internal_reports on internal_notes(report_id, created_at);

create table report_responses (
    id        uuid primary key default gen_random_uuid(),
    report_id uuid not null references reports(id) on delete cascade,
    author_id uuid not null references profiles(id),
    isi_respons text not null,
    created_at timestamptz not null default now()
);

create index idx_report_responses on report_responses(report_id);

alter table internal_notes      enable row level security;
alter table report_responses    enable row level security;


create policy response_select on report_responses for select to authenticated
    using (
        fn_is_pengelola() or (fn_is_verified() and fn_is_report_owner(report_id))
    );

create policy response_insert on report_responses for insert to authenticated
    with check (fn_is_pengelola() and author_id = auth.uid());

create policy notes_admin_all on internal_notes for all to authenticated
    using (fn_is_pengelola()) with check (fn_is_pengelola() and author_id = auth.uid());