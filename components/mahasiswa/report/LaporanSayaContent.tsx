"use client";

import { useState } from "react";
import { Button } from "@/components/shared/Button";
import { Card } from "@/components/shared/Card";
import { ReportListItem } from "../ReportListItem";
import { LaporanEmptyState } from "./LaporanEmptyState";

export type LaporanRow = {
  kode: string;
  kategori: string;
  tanggal: string;
  status: string;
  tone: "info" | "success" | "warning" | "danger" | "neutral";
  aktivitas?: string;
};

const filters = ["Semua", "Baru", "Ditinjau", "Diproses", "Selesai"];

export function LaporanSayaContent({ reports }: { reports: LaporanRow[] }) {
  const [filter, setFilter] = useState<string>("Semua");

  if (reports.length === 0) {
    return <LaporanEmptyState />;
  }

  const visibleReports =
    filter === "Semua" ? reports : reports.filter((report) => report.status === filter);

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2.5">
          {filters.map((option) => (
            <Button
              key={option}
              type="button"
              variant={filter === option ? "primary" : "secondary"}
              onClick={() => setFilter(option)}
            >
              {option}
            </Button>
          ))}
        </div>
        <Button href="/laporan/baru">Ajukan laporan</Button>
      </div>

      {visibleReports.length === 0 ? (
        <Card className="py-12 text-center">
          <p className="leading-[1.6] text-[#555]">Tidak ada laporan dengan status ini.</p>
        </Card>
      ) : (
        visibleReports.map((report) => (
          <ReportListItem
            key={report.kode}
            kode={report.kode}
            kategori={report.kategori}
            tanggal={report.tanggal}
            status={report.status}
            tone={report.tone}
            aktivitas={report.aktivitas}
            href={`/laporan/${report.kode}`}
          />
        ))
      )}
    </>
  );
}
