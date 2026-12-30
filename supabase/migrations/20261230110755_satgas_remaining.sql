create policy notes_select_satgas on internal_notes for select to authenticated using (fn_is_satgas() and fn_is_assigned(report_id));
create policy notes_insert_satgas on internal_notes for insert to authenticated with check (fn_is_satgas() and fn_is_assigned(report_id) and author_id = auth.uid());

create or replace function fn_satgas_attachments(p_report_id uuid)
returns table (
    file_path text,
    file_name varchar(200),
    mime_type varchar(100),
    size_bytes bigint,
    created_at timestamptz
)
language sql stable security definer set search_path = '' as $$
    select a.file_path, a.file_name, a.mime_type, a.size_bytes, a.created_at
    from public.attachments a
    where public.fn_is_satgas() 
        and public.fn_is_assigned(a.report_id) 
        and a.report_id = p_report_id;
$$;

revoke all on function fn_satgas_attachments(uuid) from public, anon; grant execute on function fn_satgas_attachments(uuid) to authenticated;
create policy satgas_read_report_attachments on storage.objects for select to authenticated 
    using (bucket_id = 'report-attachments' 
        and public.fn_is_satgas() 
        and public.fn_is_assigned(((storage.foldername(name))[2])::uuid));