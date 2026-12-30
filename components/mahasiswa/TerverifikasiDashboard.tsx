import { Button } from "@/components/shared/Button";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { AttachmentUploadCard } from "./AttachmentUploadCard";
import { CategoryInfoCard } from "./CategoryInfoCard";
import { EmergencyBanner } from "./EmergencyBanner";
import { LatestReportCard } from "./LatestReportCard";
import { ProfileCard } from "./ProfileCard";
import { ReportListItem } from "./ReportListItem";
import { ResponseBanner } from "./ResponseBanner";

type TerverifikasiProfile = {
  full_name: string;
  nim: string | null;
  role: string;
  status_verifikasi: string;
};

const timelineSteps = [
  { label: "Baru", caption: "Sejak 29 Desember", active: true },
  { label: "Diperiksa", caption: "Belum dimulai", active: false },
  { label: "Ditindaklanjuti", caption: "Belum dimulai", active: false },
  { label: "Selesai", caption: "Belum dimulai", active: false },
];

const reports = [
  {
    kode: "PRS-7KQ2-M9XD",
    tanggal: "29 Desember",
    status: "Baru",
    tone: "info" as const,
  },
  {
    kode: "PRS-4HTN-8WBC",
    tanggal: "12 Oktober",
    status: "Selesai",
    tone: "success" as const,
  },
];

const gridClass = "grid gap-4 [grid-template-columns:repeat(auto-fit,minmax(300px,1fr))]";

export function TerverifikasiDashboard({ profile }: { profile: TerverifikasiProfile }) {
  return (
    <>
      <header className="bg-dots mx-4 flex flex-col items-center gap-6 rounded-[32px] border border-[#e8e8ec] px-6 py-16 text-center">
        <StatusBadge tone="success">Akun terverifikasi</StatusBadge>

        <h1 className="m-0 text-[clamp(34px,4.5vw,60px)] font-medium leading-[1.12]">
          Halo, {profile.full_name}.
          <br />
          <span className="text-[#878a91]">Kami siap mendengarkan</span>
        </h1>

        <p className="max-w-[520px] leading-[1.6] text-[#555]">
          Ajukan laporan kapan pun kamu siap. Bukti boleh menyusul.
        </p>

        <Button href="/laporan/baru" size="lg" className="min-h-[58px]">
          Ajukan laporan
        </Button>
      </header>

      <main className="mx-auto flex w-full max-w-[1100px] flex-col gap-14 px-6 pb-16 pt-10">
        <LatestReportCard kode="PRS-7KQ2-M9XD" status="Baru" steps={timelineSteps} />

        <ResponseBanner count={1} href="/laporan/PRS-7KQ2-M9XD" />

        <section id="riwayat" className="flex flex-col gap-3.5">
          <h2 className="m-0 text-left text-[32px] font-medium">Laporan saya</h2>
          {reports.map((report) => (
            <ReportListItem
              key={report.kode}
              kode={report.kode}
              tanggal={report.tanggal}
              status={report.status}
              tone={report.tone}
              href={`/laporan/${report.kode}`}
            />
          ))}
        </section>

        <div className={gridClass}>
          <AttachmentUploadCard kode="PRS-7KQ2-M9XD" />
          <CategoryInfoCard />
        </div>

        <EmergencyBanner title="Sedang tidak aman? Cari bantuan sekarang." />

        <ProfileCard profile={profile} />
      </main>
    </>
  );
}
