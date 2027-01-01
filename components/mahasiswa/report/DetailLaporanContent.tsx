"use client";

import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/shared/Button";
import { Card } from "@/components/shared/Card";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { createClient } from "@/lib/supabase/client";
import { DetailSelesaiCard } from "./DetailSelesaiCard";
import { JourneyMap, type JourneyStep } from "./JourneyMap";

export type DetailLaporanProps = {
  kode: string;
  statusLabel: string;
  statusTone: "info" | "success" | "warning" | "danger" | "neutral";
  checkpoint: number;
  tanggalKirimPendek: string;
  kategori: string;
  waktu: string;
  lokasi: string;
  dikirim: string;
  kronologi: string;
  responses: { id: string; time: string; isi: string }[];
  attachments: { id: string; name: string; path: string; uploaded: string }[];
  isSelesai?: boolean;
  riwayatTanggal?: Partial<
    Record<"baru" | "ditinjau" | "diproses" | "selesai", string>
  >;
};

function buatLangkah(checkpoint: number, tanggalKirim: string): JourneyStep[] {
  function caption(stepNumber: number, labelAkhir: string) {
    if (stepNumber < checkpoint) return "Selesai";
    if (stepNumber === checkpoint) return "Sedang berjalan";
    return labelAkhir;
  }

  return [
    { label: "Baru", caption: tanggalKirim, icon: "flag" },
    { label: "Diperiksa", caption: caption(2, "Terkunci"), icon: "lock" },
    { label: "Ditindaklanjuti", caption: caption(3, "Terkunci"), icon: "lock" },
    { label: "Selesai", caption: "Garis akhir", icon: "flag" },
  ];
}

export function DetailLaporanContent({
  kode,
  statusLabel,
  statusTone,
  checkpoint,
  tanggalKirimPendek,
  kategori,
  waktu,
  lokasi,
  dikirim,
  kronologi,
  responses,
  attachments,
  isSelesai = false,
  riwayatTanggal,
}: DetailLaporanProps) {
  const [showDetail, setShowDetail] = useState(true);
  const [bukaId, setBukaId] = useState<string | null>(null);
  const [galatBuka, setGalatBuka] = useState<string | null>(null);

  const steps = buatLangkah(checkpoint, tanggalKirimPendek);

  const selesaiSteps = [
    { label: "Baru", date: riwayatTanggal?.baru ?? tanggalKirimPendek },
    { label: "Diperiksa", date: riwayatTanggal?.ditinjau },
    { label: "Ditindaklanjuti", date: riwayatTanggal?.diproses },
    { label: "Selesai", date: riwayatTanggal?.selesai },
  ];

  async function bukaLampiran(attachment: DetailLaporanProps["attachments"][number]) {
    setGalatBuka(null);
    setBukaId(attachment.id);

    const supabase = createClient();
    const { data, error } = await supabase.storage
      .from("report-attachments")
      .createSignedUrl(attachment.path, 60);

    setBukaId(null);

    if (error || !data?.signedUrl) {
      setGalatBuka("Gagal membuka bukti. Coba lagi.");
      return;
    }

    window.open(data.signedUrl, "_blank", "noopener,noreferrer");
  }

  return (
    <div className="mx-auto flex max-w-275 flex-col gap-5 px-6 pb-16 pt-7">
      <Link
        href="/laporan"
        className="inline-flex min-h-11 items-center font-semibold text-[#4a2aae] hover:opacity-80"
      >
        ← Kembali ke Laporan saya
      </Link>

      {isSelesai ? (
        <DetailSelesaiCard kode={kode} steps={selesaiSteps} />
      ) : (
        <Card padding="none" className="flex flex-col gap-4 p-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h1 className="m-0 text-[32px] font-semibold">{kode}</h1>
            <StatusBadge tone={statusTone}>{statusLabel}</StatusBadge>
          </div>

          <p className="font-semibold leading-[1.6] text-[#4a2aae]">
            Checkpoint {checkpoint} dari {steps.length} · Kamu di sini
          </p>

          <div className="bg-dots overflow-x-auto rounded-[18px] border border-[#e8e8ec]">
            <JourneyMap steps={steps} current={checkpoint} />
          </div>
        </Card>
      )}

      <div className="flex flex-wrap items-start gap-5">
        <div className="flex min-w-0 flex-[3] basis-[520px] flex-col gap-5">
          <Card padding="none" className="flex flex-col gap-4 p-7">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <h3 className="text-xl font-semibold">Isi laporan</h3>
              <Button
                type="button"
                variant="secondary"
                onClick={() => setShowDetail((value) => !value)}
              >
                {showDetail ? "Sembunyikan" : "Tampilkan"}
              </Button>
            </div>

            {showDetail ? (
              <>
                <div className="grid gap-4 [grid-template-columns:repeat(auto-fit,minmax(300px,1fr))]">
                  <div>
                    <p className="text-[13px] leading-[1.6] text-[#555]">Kategori</p>
                    <strong>{kategori}</strong>
                  </div>
                  <div>
                    <p className="text-[13px] leading-[1.6] text-[#555]">Waktu kejadian</p>
                    <strong>{waktu}</strong>
                  </div>
                  <div>
                    <p className="text-[13px] leading-[1.6] text-[#555]">Tempat</p>
                    <strong>{lokasi}</strong>
                  </div>
                  <div>
                    <p className="text-[13px] leading-[1.6] text-[#555]">Dikirim</p>
                    <strong>{dikirim}</strong>
                  </div>
                </div>

                <p className="rounded-xl bg-[#f5f6f9] p-[18px] leading-[1.6] text-[#0d0f14]">
                  {kronologi}
                </p>
              </>
            ) : (
              <p className="leading-[1.6] text-[#555]">Isi laporan disembunyikan.</p>
            )}
          </Card>

          <Card id="respons" padding="none" className="flex scroll-mt-28 flex-col gap-4 p-7">
            <h3 className="text-xl font-semibold">Respons Satgas</h3>

            {responses.length === 0 ? (
              <p className="leading-[1.6] text-[#555]">
                Belum ada respons. Satgas akan mengabari lewat halaman ini.
              </p>
            ) : (
              responses.map((response) => (
                <div key={response.id} className="border-l-4 border-[#6741ef] px-4 py-1">
                  <strong>Satgas PPKPT</strong>
                  <p className="text-[13px] leading-[1.6] text-[#555]">{response.time}</p>
                  <p className="mt-2 leading-[1.6] text-[#0d0f14]">{response.isi}</p>
                </div>
              ))
            )}
          </Card>
        </div>

        <aside className="flex flex-1 basis-[280px] flex-col gap-5">
          <Card padding="none" className="flex flex-col gap-4 p-7">
            <h3 className="text-xl font-semibold">Bukti pendukung</h3>

            {attachments.map((attachment) => (
              <div
                key={attachment.id}
                className="flex flex-wrap items-center justify-between gap-4 border-t border-[#eee] pt-3.5"
              >
                <div>
                  <strong>{attachment.name}</strong>
                  <p className="text-sm leading-[1.6] text-[#555]">
                    Diunggah {attachment.uploaded}
                  </p>
                </div>
                <Button
                  type="button"
                  variant="secondary"
                  disabled={bukaId === attachment.id}
                  onClick={() => bukaLampiran(attachment)}
                >
                  {bukaId === attachment.id ? "Membuka..." : "Buka"}
                </Button>
              </div>
            ))}

            {galatBuka && (
              <p role="alert" className="text-sm leading-[1.6] text-[#b3261e]">
                {galatBuka}
              </p>
            )}

            <Button type="button">Tambah bukti</Button>
          </Card>

          <section className="rounded-[20px] border-2 border-[#efc4c1] bg-[#fff6f5] p-6">
            <h3 className="text-xl font-semibold text-[#b3261e]">Merasa tidak aman?</h3>
            <p className="mt-1.5 leading-[1.6] text-[#555]">
              Hubungi Satgas di [NOMOR SATGAS], SAPA 129, atau 112.
            </p>
          </section>
        </aside>
      </div>
    </div>
  );
}
