create table audit_logs (
  id         bigint primary key generated always as identity,
  actor_id   uuid references profiles(id) on delete set null,
  aksi       varchar(60) not null,
  entitas    varchar(60) not null,
  entitas_id text,
  metadata   jsonb not null default '{}'::jsonb,
  ip_address inet,
  created_at timestamptz not null default now()
);

create index idx_audit_actor   on audit_logs(actor_id, created_at desc);
create index idx_audit_entitas on audit_logs(entitas, entitas_id);


alter table audit_logs            enable row level security;

create policy audit_select_admin on audit_logs for select to authenticated
    using (fn_is_pengelola());

create index idx_audit_created on audit_logs(created_at desc);

create or replace function fn_catat_audit(
  p_aksi       text,
  p_entitas    text,
  p_entitas_id text,
  p_metadata   jsonb default '{}'::jsonb
)
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.audit_logs (actor_id, aksi, entitas, entitas_id, metadata)
  values (auth.uid(), p_aksi, p_entitas, p_entitas_id,
          coalesce(p_metadata, '{}'::jsonb));
end;
$$;

revoke all on function fn_catat_audit(text, text, text, jsonb) from public, anon;
grant execute on function fn_catat_audit(text, text, text, jsonb) to authenticated;
