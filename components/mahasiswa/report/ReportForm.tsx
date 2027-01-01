"use client";

import { useState, type FormEvent } from "react";
import { createReportAction } from "@/actions/report.actions";
import { Button } from "@/components/shared/Button";
import { Card } from "@/components/shared/Card";
import { ReportFormSidebar } from "./ReportFormSidebar";
import { ReportStepper } from "./ReportStepper";
import { ReportSuccess } from "./ReportSuccess";
import { StepBukti } from "./StepBukti";
import { StepCerita } from "./StepCerita";
import { StepKategori } from "./StepKategori";
import { StepKejadian } from "./StepKejadian";
import { StepTinjau } from "./StepTinjau";
import { initialReportDraft, type ReportDraft } from "./options";

export function ReportForm() {
  const [step, setStep] = useState(1);
  const [draft, setDraft] = useState<ReportDraft>(initialReportDraft);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [warning, setWarning] = useState<string[]>([]);
  const [submitted, setSubmitted] = useState(false);
  const [kode, setKode] = useState("");

  function goToStep(nextStep: number) {
    setError(null);
    setStep(nextStep);
  }

  function updateField(field: keyof ReportDraft, value: string) {
    setDraft((prev) => ({ ...prev, [field]: value }));
  }

  function updateFiles(files: File[]) {
    setDraft((prev) => ({ ...prev, files }));
  }

  const stepValid =
    step === 1
      ? draft.kategori !== ""
      : step === 2
        ? draft.hubungan !== "" &&
          draft.tanggalKejadian !== "" &&
          draft.lokasi.trim() !== "" &&
          draft.terlapor.trim() !== ""
        : step === 3
          ? draft.kronologi.trim().length >= 20
          : true;

  function buildFormData() {
    const formData = new FormData();
    formData.set("hubungan", draft.hubungan);
    formData.set("kategoriId", draft.kategori);
    formData.set("tanggalKejadian", draft.tanggalKejadian);
    formData.set("waktuKejadian", draft.waktuKejadian);
    formData.set("lokasi", draft.lokasi);
    formData.set("kronologi", draft.kronologi);
    formData.set("pihakTerlibat", draft.pihakTerlibat);
    formData.set("saksi", draft.saksi);
    formData.set("kontakAlternatif", draft.kontakAlternatif);
    formData.set("terlapor", draft.terlapor);
    formData.set("alamat", draft.alamat);
    draft.files.forEach((file) => formData.append("berkas", file));
    return formData;
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();

    if (step < 5) {
      if (stepValid) goToStep(step + 1);
      return;
    }

    setError(null);
    setSubmitting(true);

    try {
      const result = await createReportAction(buildFormData());
      setSubmitting(false);

      if (!result.ok) {
        setError(result.error);
        return;
      }

      setKode(result.data.code);
      setWarning(result.data.warning ?? []);
      setSubmitted(true);
    } catch {
      setSubmitting(false);
      setError("Laporan gagal dikirim. Coba lagi.");
    }
  }

  function handleReset() {
    setDraft(initialReportDraft);
    setStep(1);
    setKode("");
    setWarning([]);
    setError(null);
    setSubmitted(false);
  }

  return (
    <>
      <div className="flex min-w-0 flex-[3] basis-[340px] flex-col gap-5">
        {submitted ? (
          <ReportSuccess kode={kode} warning={warning} onReset={handleReset} />
        ) : (
          <>
            <ReportStepper currentStep={step} />

            <form onSubmit={handleSubmit}>
              <Card padding="none" className="flex flex-col gap-[18px] p-8 max-[700px]:p-5">
                {step === 1 && (
                  <StepKategori
                    value={draft.kategori}
                    onChange={(value) => updateField("kategori", value)}
                  />
                )}
                {step === 2 && <StepKejadian draft={draft} onChange={updateField} />}
                {step === 3 && <StepCerita draft={draft} onChange={updateField} />}
                {step === 4 && <StepBukti files={draft.files} onChange={updateFiles} />}
                {step === 5 && <StepTinjau draft={draft} onEdit={goToStep} />}

                {error && (
                  <p
                    role="alert"
                    className="rounded-xl bg-red-50 px-4 py-3 text-sm leading-[1.6] text-red-700"
                  >
                    {error}
                  </p>
                )}

                <div className="flex justify-between gap-3 bg-white pt-2 max-[700px]:sticky max-[700px]:bottom-0 max-[700px]:border-t max-[700px]:border-[#e8e8ec] max-[700px]:py-3">
                  <Button
                    type="button"
                    variant="secondary"
                    onClick={() => goToStep(step - 1)}
                    disabled={step === 1 || submitting}
                    className="max-[700px]:flex-1"
                  >
                    Kembali
                  </Button>

                  {step < 5 ? (
                    <Button type="submit" disabled={!stepValid} className="max-[700px]:flex-1">
                      Lanjut
                    </Button>
                  ) : (
                    <Button type="submit" disabled={submitting} className="max-[700px]:flex-1">
                      {submitting ? "Mengirim..." : "Kirim laporan"}
                    </Button>
                  )}
                </div>
              </Card>
            </form>
          </>
        )}
      </div>

      <ReportFormSidebar />
    </>
  );
}
