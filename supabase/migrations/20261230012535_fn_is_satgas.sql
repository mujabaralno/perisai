create or replace function fn_is_satgas()
returns boolean language sql stable security definer set search_path = '' as $$
    select exists (
        select 1 from public.profiles
        where id = auth.uid() and role = 'satgas'
    )
$$;

revoke all on function fn_is_satgas() from public, anon;

grant execute on function fn_is_satgas() to authenticated;