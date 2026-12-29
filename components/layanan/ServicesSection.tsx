import { SectionHeading } from "@/components/shared/SectionHeading";
import { MiniFeatureCard } from "@/components/shared/MiniFeatureCard";
import { ServicePlanCard } from "./ServicePlanCard";

const gridClass = "grid gap-4 [grid-template-columns:repeat(auto-fit,minmax(300px,1fr))]";

const servicePlans = [
  {
    title: "Konseling psikologis",
    description: "Ruang bicara bersama psikolog.",
    ctaLabel: "Ajukan pendampingan",
    ctaHref: "#",
    features: [
      "Sesi tatap muka atau daring",
      "Jadwal kamu pilih sendiri",
      "Boleh didampingi teman",
    ],
  },
  {
    title: "Pengaduan kekerasan",
    description: "Ditangani oleh Satgas PPKPT.",
    ctaLabel: "Buat laporan",
    ctaHref: "#",
    features: [
      "Bisa tanpa nama",
      "Kode tiket untuk memantau",
      "Pesan tertutup dengan Satgas",
      "Terbuka untuk korban dan saksi",
    ],
    tone: "blue" as const,
  },
  {
    title: "Pendampingan hukum",
    description: "Pahami hak dan pilihanmu.",
    ctaLabel: "Ajukan pendampingan",
    ctaHref: "#",
    features: [
      "Penjelasan proses dan risiko",
      "Bantuan menyiapkan bukti",
      "Rujukan lembaga bantuan hukum",
    ],
  },
];

const otherServices = [
  {
    title: "Perlindungan akademik",
    description: "Penyesuaian kelas, bimbingan, atau ujian selama proses berjalan.",
  },
  {
    title: "Pemulihan",
    description: "Pendampingan lanjutan setelah kasus ditangani.",
  },
  {
    title: "Edukasi dan pencegahan",
    description: "Kelas dan sosialisasi untuk mahasiswa, dosen, dan staf.",
  },
];

export function ServicesSection() {
  return (
    <section id="layanan" className="mx-auto flex max-w-[1100px] flex-col gap-6 px-6 pt-[88px]">
      <SectionHeading eyebrow="Pilihan layanan" title="Bantuan untuk setiap situasi" />

      <div className={`${gridClass} mt-6 items-center`}>
        {servicePlans.map((plan) => (
          <ServicePlanCard key={plan.title} {...plan} />
        ))}
      </div>

      <div id="jenis" className={gridClass}>
        {otherServices.map((service) => (
          <MiniFeatureCard key={service.title} title={service.title} description={service.description} />
        ))}
      </div>
    </section>
  );
}
