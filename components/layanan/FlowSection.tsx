import { SectionHeading } from "@/components/shared/SectionHeading";

const steps = [
  {
    title: "1. Kirim laporan",
    description: "Ceritakan kejadian dan simpan kode tiketmu.",
  },
  {
    title: "2. Verifikasi",
    description: "Satgas membaca dan menghubungimu lewat pesan.",
  },
  {
    title: "3. Pemeriksaan",
    description: "Keterangan dan bukti dikumpulkan dengan hati-hati.",
  },
  {
    title: "4. Tindak lanjut",
    description: "Kamu diberi tahu hasil dan pilihan pemulihan.",
  },
];

export function FlowSection() {
  return (
    <section id="alur" className="mx-auto flex max-w-[1100px] flex-col gap-6 px-6 pt-[88px]">
      <SectionHeading eyebrow="Alur" title="Setelah kamu melapor" />

      <div className="mt-4 flex flex-wrap gap-4">
        {steps.map((step) => (
          <div key={step.title} className="flex-1 basis-[200px] border-t-4 border-[#1565e8] pt-5">
            <h3 className="text-xl font-semibold">{step.title}</h3>
            <p className="mt-2 leading-[1.6] text-[#555]">{step.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
