"use client";

import { TextArea } from "@/components/shared/TextArea";
import { TextField } from "@/components/shared/TextField";
import type { ReportDraft } from "./options";

type StepCeritaProps = {
  draft: ReportDraft;
  onChange: (field: keyof ReportDraft, value: string) => void;
};

export function StepCerita({ draft, onChange }: StepCeritaProps) {
  return (
    <>
      <h2 className="m-0 text-left text-[22px] font-semibold">Ceritakan yang terjadi</h2>

      <TextArea
        id="kronologi"
        label="Kronologi"
        placeholder="Tidak harus lengkap. Tulis yang kamu ingat."
        rows={8}
        className="min-h-[200px]"
        value={draft.kronologi}
        onChange={(value) => onChange("kronologi", value)}
        minLength={20}
        required
      />
      <p className="-mt-2 text-[13px] leading-[1.6] text-[#555]">Minimal 20 karakter.</p>

      <TextArea
        id="pihak_terlibat"
        label="Pihak yang terlibat (opsional)"
        rows={3}
        value={draft.pihakTerlibat}
        onChange={(value) => onChange("pihakTerlibat", value)}
      />

      <TextArea
        id="saksi"
        label="Saksi (opsional)"
        rows={3}
        value={draft.saksi}
        onChange={(value) => onChange("saksi", value)}
      />

      <TextField
        id="kontak_alternatif"
        label="Kontak alternatif (opsional)"
        placeholder="Hanya dibaca pengelola"
        value={draft.kontakAlternatif}
        onChange={(value) => onChange("kontakAlternatif", value)}
      />
    </>
  );
}
