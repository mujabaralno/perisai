create policy history_select_satgas on report_status_history for select to authenticated 
    using (fn_is_satgas() and fn_is_assigned(report_id))