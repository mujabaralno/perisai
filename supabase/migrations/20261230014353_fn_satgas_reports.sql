create or replace function fn_satgas_reports(p_kode text default null)
returns table (
    id uuid,
    kode_laporan varchar(20),
    kategori_id smallint,
    hubungan public.hubungan_kejadian,
    kronologi_enc text,
    tanggal_kejadian date,
    waktu_kejadian varchar(60),
    lokasi_enc text,
    pihak_terlibat_enc text,
    saksi_enc text,
    terlapor text,
    alamat text,
    status public.status_laporan,
    prioritas public.prioritas_laporan,
    created_at timestamptz,
    updated_at timestamptz
)
language sql stable security definer set search_path = '' as $$
    select r.id, r.kode_laporan, r.kategori_id, r.hubungan, r.kronologi_enc,
         r.tanggal_kejadian, r.waktu_kejadian, r.lokasi_enc,
         r.pihak_terlibat_enc, r.saksi_enc, r.terlapor, r.alamat,
         r.status, r.prioritas, r.created_at, r.updated_at
    from public.reports r
    where public.fn_is_satgas()
        and r.petugas_id = auth.uid()
        and (p_kode is null or r.kode_laporan = p_kode);
$$;

revoke all on function fn_satgas_reports(text) from public, anon;
grant execute on function fn_satgas_reports(text) to authenticated;