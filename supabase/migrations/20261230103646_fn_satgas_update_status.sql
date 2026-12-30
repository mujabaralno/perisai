create or replace function fn_satgas_update_status(p_report_id uuid, p_status public.status_laporan)
returns void language plpgsql security definer set search_path = '' as $$
begin
    if not public.fn_is_satgas() or not public.fn_is_assigned(p_report_id) then
        raise exception 'laporan bukan tugasmu';
    end if;
    update public.reports set status = p_status where id = p_report_id;
end; $$;

revoke all on function fn_satgas_update_status(uuid, public.status_laporan) from public, anon;
grant execute on function fn_satgas_update_status(uuid, public.status_laporan) to authenticated;