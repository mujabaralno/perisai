create table attachments (
  id          uuid primary key default gen_random_uuid(),
  report_id   uuid not null references reports(id) on delete cascade,
  file_path   text not null,
  file_name   varchar(200) not null,
  mime_type   varchar(100) not null,
  size_bytes  bigint not null,
  uploaded_by uuid not null references profiles(id),
  created_at  timestamptz not null default now(),
  constraint chk_mime check (mime_type in ('image/jpeg','image/png','image/webp','application/pdf','video/mp4')),
  constraint chk_size check (size_bytes between 1 and 26214400)
);

create index idx_attachments_report on attachments(report_id);

alter table attachments enable row level security;

create policy attachments_select on attachments for select to authenticated
  using (fn_is_pengelola() or (fn_is_verified() and fn_is_report_owner(report_id)));

create policy attachments_insert on attachments for insert to authenticated
  with check (uploaded_by = auth.uid() and fn_is_verified() and fn_is_report_owner(report_id));

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'report-attachments', 'report-attachments', false, 26214400,
  array['image/jpeg','image/png','image/webp','application/pdf','video/mp4']
)
on conflict (id) do update set
  public = excluded.public,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

create policy report_files_insert on storage.objects for insert to authenticated
  with check (
    bucket_id = 'report-attachments'
    and (storage.foldername(name))[1] = 'reports'
    and fn_is_verified()
    and fn_is_report_owner(((storage.foldername(name))[2])::uuid)
  );

create policy report_files_select on storage.objects for select to authenticated
  using (
    bucket_id = 'report-attachments'
    and (
      fn_is_pengelola()
      or (
        fn_is_verified()
        and (storage.foldername(name))[1] = 'reports'
        and fn_is_report_owner(((storage.foldername(name))[2])::uuid)
      )
    )
  );

drop policy attachments_insert on attachments;

create policy attachments_insert on attachments for insert to authenticated
  with check (
    uploaded_by = auth.uid()
    and fn_is_verified()
    and fn_is_report_owner(report_id)
    and file_path like 'reports/' || report_id::text || '/%'
  );

