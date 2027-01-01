import type { Metadata } from "next";
import { ReportForm } from "@/components/mahasiswa/report/ReportForm";

export const metadata: Metadata = {
  title: "Perisai — buat laporan",
  description: "Ajukan laporan kekerasan atau pelanggaran di kampus secara aman.",
};

export default function BuatLaporanPage() {
  return (
    <>
      <header className="mx-auto max-w-[1100px] px-6 pt-8">
        <h1 className="m-0 text-[30px] font-semibold">Buat laporan</h1>
        <p className="leading-[1.6] text-[#555]">Ceritakan sebisamu. Kamu bisa berhenti kapan saja.</p>
      </header>

      <main className="mx-auto flex max-w-[1100px] flex-wrap items-start gap-6 px-6 pb-12 pt-5">
        <ReportForm />
      </main>
    </>
  );
}
