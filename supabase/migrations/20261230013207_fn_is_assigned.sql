create or replace function fn_is_assigned(rid uuid)
returns boolean language sql stable security definer set search_path = '' as $$
    select exists (
        select 1 from public.reports
        where id = rid and petugas_id = auth.uid()
    )
$$;

revoke all on function fn_is_assigned(uuid) from public, anon;
grant execute on function fn_is_assigned(uuid) to authenticated