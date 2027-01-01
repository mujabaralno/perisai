"use client";

import { OptionCard } from "@/components/shared/OptionCard";
import { TextField } from "@/components/shared/TextField";
import { hubunganOptions, type ReportDraft } from "./options";

type StepKejadianProps = {
  draft: ReportDraft;
  onChange: (field: keyof ReportDraft, value: string) => void;
};

export function StepKejadian({ draft, onChange }: StepKejadianProps) {
  return (
    <>
      <h2 className="m-0 text-left text-[22px] font-semibold">Tentang kejadian</h2>

      <fieldset className="m-0 border-0 p-0">
        <legend className="mb-3 text-[15px] font-medium">Hubungan kamu dengan kejadian</legend>
        <div className="grid gap-4 sm:grid-cols-3">
          {hubunganOptions.map((option) => (
            <OptionCard
              key={option.value}
              name="hubungan"
              value={option.value}
              checked={draft.hubungan === option.value}
              onChange={(value) => onChange("hubungan", value)}
            >
              <strong>{option.label}</strong>
              <span className="block text-sm font-normal text-[#555]">{option.description}</span>
            </OptionCard>
          ))}
        </div>
      </fieldset>

      <div className="grid gap-4 sm:grid-cols-2">
        <TextField
          id="tanggal_kejadian"
          label="Tanggal kejadian"
          type="date"
          value={draft.tanggalKejadian}
          onChange={(value) => onChange("tanggalKejadian", value)}
          required
        />
        <TextField
          id="waktu_kejadian"
          label="Waktu kejadian (opsional)"
          placeholder="siang, ±13.00"
          value={draft.waktuKejadian}
          onChange={(value) => onChange("waktuKejadian", value)}
        />
      </div>

      <TextField
        id="lokasi"
        label="Lokasi"
        placeholder="Gedung, ruang, atau tempat kejadian"
        value={draft.lokasi}
        onChange={(value) => onChange("lokasi", value)}
        required
      />

      <div className="grid gap-4 sm:grid-cols-2">
        <TextField
          id="terlapor"
          label="Terlapor"
          placeholder="Nama orang yang dilaporkan"
          value={draft.terlapor}
          onChange={(value) => onChange("terlapor", value)}
          required
        />
        <TextField
          id="alamat"
          label="Alamat (opsional)"
          placeholder="Alamat terkait kejadian"
          value={draft.alamat}
          onChange={(value) => onChange("alamat", value)}
        />
      </div>
    </>
  );
}
