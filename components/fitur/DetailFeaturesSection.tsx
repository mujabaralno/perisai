import { MiniFeatureCard } from "@/components/shared/MiniFeatureCard";
import { SectionHeading } from "@/components/shared/SectionHeading";

const details = [
  {
    title: "Keluar cepat",
    description: "Satu tombol untuk langsung meninggalkan halaman.",
  },
  {
    title: "Unggah bukti",
    description: "Foto, tangkapan layar, atau rekaman bisa menyusul.",
  },
  {
    title: "Simpan draf",
    description: "Berhenti dulu, lanjutkan saat sudah siap.",
  },
  {
    title: "Notifikasi netral",
    description: "Pemberitahuan tidak menampilkan isi laporan.",
  },
  {
    title: "Jadwal pendampingan",
    description: "Pilih waktu sesi yang cocok untukmu.",
  },
  {
    title: "Nyaman di ponsel",
    description: "Semua langkah bisa dilakukan dari HP.",
  },
];

const gridClass = "grid gap-4 [grid-template-columns:repeat(auto-fit,minmax(300px,1fr))]";

export function DetailFeaturesSection() {
  return (
    <section className="mx-auto flex max-w-[1100px] flex-col gap-6 px-6 py-[88px]">
      <SectionHeading title="Detail kecil yang menjagamu" />

      <div className={`${gridClass} mt-4`}>
        {details.map((detail) => (
          <MiniFeatureCard
            key={detail.title}
            title={detail.title}
            description={detail.description}
          />
        ))}
      </div>
    </section>
  );
}
