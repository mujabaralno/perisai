"use client";

import type { ReactNode } from "react";
import { hubunganOptions, kategoriOptions, type ReportDraft } from "./options";

type StepTinjauProps = {
  draft: ReportDraft;
  onEdit: (step: number) => void;
};

function labelOf(options: { value: string; label: string }[], value: string) {
  return options.find((option) => option.value === value)?.label ?? "—";
}

function orDash(value: string) {
  return value.trim() === "" ? "—" : value;
}

function SummarySection({
  title,
  onEdit,
  children,
}: {
  title: string;
  onEdit: () => void;
  children: ReactNode;
}) {
  return (
    <section className="rounded-[14px] border border-[#e8e8ec] p-[18px]">
      <div className="flex items-center justify-between">
        <h3 className="text-[17px] font-semibold">{title}</h3>
        <button
          type="button"
          onClick={onEdit}
          className="inline-flex min-h-11 items-center font-semibold text-[#4a2aae] hover:opacity-80"
        >
          Ubah
        </button>
      </div>
      {children}
    </section>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <p className="mt-1 leading-[1.6] text-[#555]">
      <strong className="text-[#0d0f14]">{label}:</strong> {value}
    </p>
  );
}

export function StepTinjau({ draft, onEdit }: StepTinjauProps) {
  return (
    <>
      <h2 className="m-0 text-left text-[22px] font-semibold">Periksa sebelum mengirim</h2>

      <SummarySection title="Jenis kejadian" onEdit={() => onEdit(1)}>
        <Row label="Kategori" value={labelOf(kategoriOptions, draft.kategori)} />
      </SummarySection>

      <SummarySection title="Kejadian" onEdit={() => onEdit(2)}>
        <Row label="Hubungan" value={labelOf(hubunganOptions, draft.hubungan)} />
        <Row label="Tanggal" value={orDash(draft.tanggalKejadian)} />
        <Row label="Waktu" value={orDash(draft.waktuKejadian)} />
        <Row label="Lokasi" value={orDash(draft.lokasi)} />
        <Row label="Terlapor" value={orDash(draft.terlapor)} />
        <Row label="Alamat" value={orDash(draft.alamat)} />
      </SummarySection>

      <SummarySection title="Cerita" onEdit={() => onEdit(3)}>
        <Row label="Kronologi" value={orDash(draft.kronologi)} />
        <Row label="Pihak terlibat" value={orDash(draft.pihakTerlibat)} />
        <Row label="Saksi" value={orDash(draft.saksi)} />
        <Row label="Kontak alternatif" value={orDash(draft.kontakAlternatif)} />
      </SummarySection>

      <SummarySection title="Bukti" onEdit={() => onEdit(4)}>
        <Row
          label="File"
          value={
            draft.files.length > 0 ? draft.files.map((file) => file.name).join(", ") : "—"
          }
        />
      </SummarySection>

      <p className="rounded-xl bg-[#fff4c2] p-4 leading-[1.6] text-[#4d3900]">
        Setelah dikirim, kamu dapat kode laporan. Simpan baik-baik.
      </p>
    </>
  );
}
