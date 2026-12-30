import { StatusBadge } from "@/components/shared/StatusBadge";
import { EducationLinksSection } from "./EducationLinksSection";
import { EmergencyBanner } from "./EmergencyBanner";
import { LockedFeatureCard } from "./LockedFeatureCard";
import { ProfileCard } from "./ProfileCard";
import { VerificationProgress } from "./VerificationProgress";

type MenungguProfile = {
  full_name: string;
  nim: string | null;
  role: string;
  status_verifikasi: string;
};

const lockedFeatures = [
  {
    title: "Ajukan laporan",
    description: "Ceritakan kejadian dan dapatkan kode tiket.",
  },
  {
    title: "Unggah bukti",
    description: "Lampirkan foto atau dokumen pendukung.",
  },
  {
    title: "Riwayat laporan",
    description: "Pantau status dan respons Satgas.",
  },
];

const gridClass = "grid gap-4 [grid-template-columns:repeat(auto-fit,minmax(300px,1fr))]";

export function MenungguDashboard({ profile }: { profile: MenungguProfile }) {
  return (
    <>
      <header className="bg-dots mx-4 flex flex-col items-center gap-6 rounded-[32px] border border-[#e8e8ec] px-6 py-14 text-center">
        <StatusBadge tone="warning">Menunggu verifikasi</StatusBadge>

        <h1 className="m-0 text-[clamp(34px,4.5vw,60px)] font-medium leading-[1.12]">
          Akunmu sedang diperiksa,
          <br />
          <span className="text-[#878a91]">sebentar lagi ya</span>
        </h1>

        <p className="max-w-[560px] leading-[1.6] text-[#555]">
          Pengelola mencocokkan datamu. Perkiraan waktu: 1x24jam. Sambil menunggu, kamu bisa membaca
          edukasi dan memeriksa profilmu.
        </p>

        <VerificationProgress />
      </header>

      <main className="mx-auto flex w-full max-w-[1100px] flex-col gap-14 px-6 py-16">
        <EmergencyBanner />

        <section className="flex flex-col gap-5">
          <h2 className="m-0 text-left text-[32px] font-medium">Yang akan terbuka</h2>
          <div className={gridClass}>
            {lockedFeatures.map((feature) => (
              <LockedFeatureCard
                key={feature.title}
                title={feature.title}
                description={feature.description}
              />
            ))}
          </div>
        </section>

        <EducationLinksSection />

        <ProfileCard profile={profile} />
      </main>
    </>
  );
}
