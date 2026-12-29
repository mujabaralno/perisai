import { SectionHeading } from "@/components/shared/SectionHeading";
import { AppPreview } from "./AppPreview";

const services = [
  {
    title: "Identitas dijaga",
    description: "Kamu memilih siapa yang boleh tahu namamu.",
  },
  {
    title: "Alur terbuka",
    description: "Setiap tahap tercatat, tidak perlu bolak-balik bertanya.",
  },
  {
    title: "Pendampingan nyata",
    description: "Psikologis, hukum, dan akademik sesuai kebutuhanmu.",
  },
];

export function ServicesSection() {
  return (
    <section id="layanan" className="mx-auto flex max-w-[1100px] flex-col gap-8 px-6 pt-[88px]">
      <SectionHeading
        eyebrow="Layanan"
        title={
          <>
            Aman untuk melapor,
            <br />
            jelas untuk dipantau
          </>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
        {services.map((service) => (
          <div key={service.title} className="border-l border-[#e3e3e8] px-6 py-2">
            <h3 className="text-xl font-semibold text-[#1565e8]">{service.title}</h3>
            <p className="text-[#555] leading-[1.6]">{service.description}</p>
          </div>
        ))}
      </div>

      <AppPreview />
    </section>
  );
}
