import { Callout } from "@/components/shared/Callout";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { ComplaintTypeCard } from "./ComplaintTypeCard";

const complaintTypes = [
  {
    title: "Kekerasan fisik",
    description: "Tindakan dengan kontak fisik, dengan atau tanpa alat.",
    tags: ["Memukul", "Mendorong", "Menjambak"],
  },
  {
    title: "Kekerasan psikis",
    description:
      "Perbuatan nonfisik yang merendahkan, menakuti, atau membuat tidak nyaman.",
    tags: ["Menghina", "Mengancam", "Mengucilkan"],
  },
  {
    title: "Perundungan",
    description:
      "Kekerasan fisik atau psikis yang berulang, dengan kuasa yang tidak seimbang.",
    tags: ["Ejekan berulang", "Pemalakan", "Perpeloncoan"],
  },
  {
    title: "Kekerasan seksual",
    description:
      "Perbuatan yang merendahkan, melecehkan, atau menyerang tubuh dan seksualitas seseorang.",
    tags: ["Komentar seksual", "Sentuhan tanpa izin", "Kiriman tidak senonoh"],
  },
  {
    title: "Diskriminasi dan intoleransi",
    description:
      "Pembedaan atau pengabaian karena identitas atau latar belakang seseorang.",
    tags: ["Suku dan ras", "Agama", "Disabilitas"],
  },
  {
    title: "Kebijakan mengandung kekerasan",
    description:
      "Aturan tertulis atau lisan yang menimbulkan atau berpotensi menimbulkan kekerasan.",
    tags: ["Surat edaran", "Instruksi", "Imbauan"],
  },
];

const gridClass = "grid gap-4 [grid-template-columns:repeat(auto-fit,minmax(300px,1fr))]";

export function JenisListSection() {
  return (
    <section id="jenis" className="mx-auto flex max-w-[1100px] flex-col gap-6 px-6 py-[88px]">
      <SectionHeading eyebrow="Enam bentuk" title="Kenali yang kamu alami atau lihat" />

      <div className={`${gridClass} mt-6`}>
        {complaintTypes.map((type) => (
          <ComplaintTypeCard
            key={type.title}
            title={type.title}
            description={type.description}
            tags={type.tags}
          />
        ))}
      </div>

      <Callout>
        <h3 className="text-xl font-semibold">Tidak yakin masuk jenis yang mana?</h3>
        <p className="mt-2 leading-[1.6] text-[#555]">
          Ceritakan saja kejadiannya. Satgas yang akan membantu menentukan.
        </p>
      </Callout>
    </section>
  );
}
